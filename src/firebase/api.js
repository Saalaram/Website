import { db, storage, isFirebaseConfigured } from './config';
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { initialProjects, initialProducts } from './mockData';

// --------------------------------------------------------------------------
// Helpers
// --------------------------------------------------------------------------

// Browser-only storage used in demo mode (no Firebase settings).
const LOCAL_STORAGE_PROJECTS = 'saalaram_projects_v1';
const LOCAL_STORAGE_PRODUCTS = 'saalaram_products_v1';
const LOCAL_STORAGE_INQUIRIES = 'saalaram_inquiries_v1';

// Public pages give Firestore this long before falling back to sample data,
// so visitors never sit on an endless "Loading…" spinner.
const READ_TIMEOUT_MS = 8000;

// Image used when a project/product is saved without a photo.
const PLACEHOLDER_IMAGE = '/assets/images/Civil.png';

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB — must match storage.rules
const MAX_BLUEPRINT_BYTES = 15 * 1024 * 1024; // 15 MB — must match storage.rules

function withTimeout(promise, ms, label) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms / 1000}s`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

function getLocalItems(key, fallbackData) {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) {
      localStorage.setItem(key, JSON.stringify(fallbackData));
      return fallbackData;
    }
    return JSON.parse(saved);
  } catch {
    return fallbackData;
  }
}

function saveLocalItem(key, fallbackData, item) {
  const current = getLocalItems(key, fallbackData);
  try {
    localStorage.setItem(key, JSON.stringify([item, ...current]));
  } catch {
    // Storage full or blocked — demo mode only, safe to ignore.
  }
}

// Firestore Timestamps → ISO strings, so the UI can use `new Date(value)`.
function docToPlain(snapshot) {
  const data = snapshot.data();
  const plain = { id: snapshot.id };
  for (const [key, value] of Object.entries(data)) {
    plain[key] = value instanceof Timestamp ? value.toDate().toISOString() : value;
  }
  return plain;
}

function safeFileName(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-80);
}

async function uploadFile(folder, file, maxBytes) {
  if (file.size > maxBytes) {
    throw new Error(`File is too large (max ${Math.round(maxBytes / 1024 / 1024)} MB).`);
  }
  const path = `${folder}/${Date.now()}_${safeFileName(file.name)}`;
  const snapshot = await uploadBytes(ref(storage, path), file, {
    contentType: file.type || 'application/octet-stream',
  });
  return { path, ref: snapshot.ref };
}

function filterByCategory(items, categoryFilter) {
  if (categoryFilter === 'All') return items;
  return items.filter((item) => item.category === categoryFilter);
}

// --------------------------------------------------------------------------
// PROJECTS & PORTFOLIO
// --------------------------------------------------------------------------
export async function getProjects(categoryFilter = 'All') {
  if (isFirebaseConfigured) {
    try {
      const projectsRef = collection(db, 'projects');
      const q = categoryFilter !== 'All'
        ? query(projectsRef, where('category', '==', categoryFilter), orderBy('createdAt', 'desc'))
        : query(projectsRef, orderBy('createdAt', 'desc'));
      const snapshot = await withTimeout(getDocs(q), READ_TIMEOUT_MS, 'Loading projects');
      if (!snapshot.empty) return snapshot.docs.map(docToPlain);
    } catch (err) {
      console.warn('Projects could not be loaded from Firestore — showing sample data:', err.message);
    }
    return filterByCategory(initialProjects, categoryFilter);
  }
  return filterByCategory(getLocalItems(LOCAL_STORAGE_PROJECTS, initialProjects), categoryFilter);
}

// Admin only. Throws on failure so the dashboard can show the error.
export async function createProject(projectData, imageFile) {
  if (!isFirebaseConfigured) {
    const imageUrl = imageFile ? URL.createObjectURL(imageFile) : PLACEHOLDER_IMAGE;
    const saved = {
      id: `proj_${Date.now()}`,
      ...projectData,
      coverImage: imageUrl,
      images: [imageUrl],
      createdAt: new Date().toISOString(),
    };
    saveLocalItem(LOCAL_STORAGE_PROJECTS, initialProjects, saved);
    return saved;
  }

  let imageUrl = PLACEHOLDER_IMAGE;
  if (imageFile) {
    const uploaded = await uploadFile('projects', imageFile, MAX_IMAGE_BYTES);
    imageUrl = await getDownloadURL(uploaded.ref);
  }

  const newProject = { ...projectData, coverImage: imageUrl, images: [imageUrl] };
  const docRef = await addDoc(collection(db, 'projects'), {
    ...newProject,
    createdAt: serverTimestamp(),
  });
  return { id: docRef.id, ...newProject, createdAt: new Date().toISOString() };
}

// --------------------------------------------------------------------------
// PRODUCTS CATALOG
// --------------------------------------------------------------------------
export async function getProducts(categoryFilter = 'All') {
  if (isFirebaseConfigured) {
    try {
      const productsRef = collection(db, 'products');
      const q = categoryFilter !== 'All'
        ? query(productsRef, where('category', '==', categoryFilter))
        : query(productsRef);
      const snapshot = await withTimeout(getDocs(q), READ_TIMEOUT_MS, 'Loading products');
      if (!snapshot.empty) return snapshot.docs.map(docToPlain);
    } catch (err) {
      console.warn('Products could not be loaded from Firestore — showing sample data:', err.message);
    }
    return filterByCategory(initialProducts, categoryFilter);
  }
  return filterByCategory(getLocalItems(LOCAL_STORAGE_PRODUCTS, initialProducts), categoryFilter);
}

// Admin only. Throws on failure so the dashboard can show the error.
export async function createProduct(productData, imageFile) {
  if (!isFirebaseConfigured) {
    const imageUrl = imageFile ? URL.createObjectURL(imageFile) : PLACEHOLDER_IMAGE;
    const saved = {
      id: `prod_${Date.now()}`,
      ...productData,
      images: [imageUrl],
      inStock: true,
      createdAt: new Date().toISOString(),
    };
    saveLocalItem(LOCAL_STORAGE_PRODUCTS, initialProducts, saved);
    return saved;
  }

  let imageUrl = PLACEHOLDER_IMAGE;
  if (imageFile) {
    const uploaded = await uploadFile('products', imageFile, MAX_IMAGE_BYTES);
    imageUrl = await getDownloadURL(uploaded.ref);
  }

  const newProduct = { ...productData, images: [imageUrl], inStock: true };
  const docRef = await addDoc(collection(db, 'products'), {
    ...newProduct,
    createdAt: serverTimestamp(),
  });
  return { id: docRef.id, ...newProduct, createdAt: new Date().toISOString() };
}

// --------------------------------------------------------------------------
// CONTACT & QUOTE INQUIRIES
// --------------------------------------------------------------------------

// Public. Throws on failure so the form can tell the visitor to call instead —
// an enquiry must never be reported as sent when it wasn't.
export async function submitQuoteInquiry(inquiryData, documentFile) {
  const record = {
    ...inquiryData,
    attachedFilePath: null,
    attachedFileName: documentFile ? documentFile.name.slice(0, 200) : null,
    status: 'New',
  };

  if (!isFirebaseConfigured) {
    const saved = { id: `inq_${Date.now()}`, ...record, submittedAt: new Date().toISOString() };
    saveLocalItem(LOCAL_STORAGE_INQUIRIES, [], saved);
    return { id: saved.id, success: true };
  }

  if (documentFile) {
    // Visitors may upload but not read back; only admins can open blueprints,
    // so we store the file's path and the dashboard fetches a link on demand.
    const uploaded = await uploadFile('blueprints', documentFile, MAX_BLUEPRINT_BYTES);
    record.attachedFilePath = uploaded.path;
  }

  const docRef = await addDoc(collection(db, 'inquiries'), {
    ...record,
    submittedAt: serverTimestamp(),
  });
  return { id: docRef.id, success: true };
}

// Admin only. Throws on failure (e.g. not signed in as an admin).
export async function getInquiries() {
  if (!isFirebaseConfigured) {
    return getLocalItems(LOCAL_STORAGE_INQUIRIES, []);
  }
  const q = query(collection(db, 'inquiries'), orderBy('submittedAt', 'desc'));
  const snapshot = await withTimeout(getDocs(q), READ_TIMEOUT_MS * 2, 'Loading enquiries');
  return snapshot.docs.map(docToPlain);
}

// Admin only. Returns a temporary download link for an uploaded blueprint.
export async function getAttachmentUrl(path) {
  return getDownloadURL(ref(storage, path));
}
