import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';

const FILE_PATH = path.join(process.cwd(), 'backend', 'data', 'db.json');

// Ensure directory and file exists
const dir = path.dirname(FILE_PATH);
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const getEmptyDb = () => {
  const rameshId = '64f7b2f1c8d5a1b3c9d7e001';
  const sunitaId = '64f7b2f1c8d5a1b3c9d7e002';
  const greenAgroId = '64f7b2f1c8d5a1b3c9d7e003';
  const krishnaId = '64f7b2f1c8d5a1b3c9d7e004';
  const mangoId = '64f7b2f1c8d5a1b3c9d7e005';
  const potatoId = '64f7b2f1c8d5a1b3c9d7e006';

  return {
    users: [
      {
        _id: rameshId,
        name: 'Ramesh Kumar',
        email: 'farmer@example.com',
        phone: '+91 98765 43210',
        password: '$2a$10$3zR1Y6P2Xg72gUuO17M5p.fRsh0W5p.fRsh0W5p.fRsh0W5p.fRsh0W', // password123
        roles: ['buyer', 'farmer'],
        isVerifiedFarmer: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '64f7b2f1c8d5a1b3c9d7e007',
        name: 'Priya Sharma',
        email: 'buyer@example.com',
        phone: '+91 99887 76655',
        password: '$2a$10$3zR1Y6P2Xg72gUuO17M5p.fRsh0W5p.fRsh0W5p.fRsh0W5p.fRsh0W', // password123
        roles: ['buyer'],
        isVerifiedFarmer: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ],
    products: [
      {
        _id: '64f7c2f1c8d5a1b3c9d7f001',
        name: 'Premium Wheat',
        price: 25,
        unit: 'kg',
        stock: 2000,
        category: 'Grain',
        img: '🌾',
        farmer: rameshId,
        farmerName: 'Ramesh Kumar',
        location: 'Ludhiana, Punjab',
        rating: 4.8,
        reviews: [
          { userName: 'Priya Sharma', rating: 5, comment: 'Excellent quality grain, very clean.', createdAt: new Date().toISOString() }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '64f7c2f1c8d5a1b3c9d7f002',
        name: 'Basmati Rice',
        price: 55,
        unit: 'kg',
        stock: 800,
        category: 'Grain',
        img: '🍚',
        farmer: sunitaId,
        farmerName: 'Sunita Farms',
        location: 'Karnal, Haryana',
        rating: 4.9,
        reviews: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '64f7c2f1c8d5a1b3c9d7f003',
        name: 'Organic Tomatoes',
        price: 32,
        unit: 'kg',
        stock: 400,
        category: 'Vegetable',
        img: '🍅',
        farmer: greenAgroId,
        farmerName: 'GreenField Agro',
        location: 'Nashik, Maharashtra',
        rating: 4.6,
        reviews: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '64f7c2f1c8d5a1b3c9d7f004',
        name: 'Red Nashik Onions',
        price: 28,
        unit: 'kg',
        stock: 1500,
        category: 'Vegetable',
        img: '🧅',
        farmer: krishnaId,
        farmerName: 'Krishna Farm',
        location: 'Nashik, Maharashtra',
        rating: 4.7,
        reviews: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '64f7c2f1c8d5a1b3c9d7f005',
        name: 'Alphonso Mangoes',
        price: 90,
        unit: 'kg',
        stock: 300,
        category: 'Fruit',
        img: '🥭',
        farmer: mangoId,
        farmerName: 'Ratnagiri Orchards',
        location: 'Ratnagiri, Maharashtra',
        rating: 5.0,
        reviews: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '64f7c2f1c8d5a1b3c9d7f006',
        name: 'Shimla Potatoes',
        price: 18,
        unit: 'kg',
        stock: 3000,
        category: 'Vegetable',
        img: '🥔',
        farmer: potatoId,
        farmerName: 'Himachal Co-op',
        location: 'Shimla, Himachal Pradesh',
        rating: 4.5,
        reviews: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ],
    orders: [
      {
        _id: '64f7d2f1c8d5a1b3c9d7g001',
        product: '64f7c2f1c8d5a1b3c9d7f003',
        productName: 'Organic Tomatoes',
        quantity: 200,
        price: 6400,
        buyer: '64f7b2f1c8d5a1b3c9d7e007',
        buyerName: 'Priya Sharma',
        farmer: greenAgroId,
        farmerName: 'GreenField Agro',
        status: 'Delivered',
        createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
        deliveryLocation: 'Metro Mandi, Mumbai'
      },
      {
        _id: '64f7d2f1c8d5a1b3c9d7g002',
        product: '64f7c2f1c8d5a1b3c9d7f004',
        productName: 'Red Nashik Onions',
        quantity: 500,
        price: 14000,
        buyer: '64f7b2f1c8d5a1b3c9d7e007',
        buyerName: 'Priya Sharma',
        farmer: krishnaId,
        farmerName: 'Krishna Farm',
        status: 'Processing',
        createdAt: new Date().toISOString(),
        deliveryLocation: 'Metro Mandi, Mumbai'
      }
    ]
  };
};

export const readDb = () => {
  try {
    if (!fs.existsSync(FILE_PATH)) {
      fs.writeFileSync(FILE_PATH, JSON.stringify(getEmptyDb(), null, 2));
    }
    const data = fs.readFileSync(FILE_PATH, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return getEmptyDb();
  }
};

export const writeDb = (data) => {
  try {
    fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Error writing fallback database:', err);
  }
};

const generateId = () => {
  return [...Array(24)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
};

const getCollectionName = (modelName) => {
  const lower = modelName.toLowerCase();
  if (lower === 'user') return 'users';
  if (lower === 'product') return 'products';
  if (lower === 'order') return 'orders';
  return lower + 's';
};

const matchesQuery = (item, query) => {
  if (!query || Object.keys(query).length === 0) return true;
  
  for (const [key, val] of Object.entries(query)) {
    if (key === '$or') {
      if (Array.isArray(val)) {
        const anyMatch = val.some(subQuery => matchesQuery(item, subQuery));
        if (!anyMatch) return false;
      }
      continue;
    }

    const itemVal = item[key];
    
    if (val && typeof val === 'object' && val.$regex !== undefined) {
      const regexStr = val.$regex;
      const options = val.$options || '';
      const regex = new RegExp(regexStr, options);
      if (!regex.test(String(itemVal || ''))) return false;
    } else if (val && typeof val === 'object') {
      if (String(itemVal) !== String(val)) return false;
    } else {
      if (String(itemVal) !== String(val)) return false;
    }
  }
  return true;
};

const applyUpdate = (item, update) => {
  const copy = { ...item };
  if (update.$set) {
    Object.assign(copy, update.$set);
  } else {
    Object.keys(update).forEach(key => {
      if (!key.startsWith('$')) {
        copy[key] = update[key];
      }
    });
  }
  return copy;
};

const createDocWrapper = (modelName, item) => {
  if (!item) return null;
  
  const doc = JSON.parse(JSON.stringify(item));
  const collectionName = getCollectionName(modelName);
  const idStr = String(doc._id);
  
  doc._id = {
    toString: () => idStr,
    valueOf: () => idStr,
    [Symbol.toPrimitive]: () => idStr
  };
  
  ['farmer', 'product', 'buyer'].forEach(field => {
    if (doc[field]) {
      const fieldIdStr = String(doc[field]);
      doc[field] = {
        toString: () => fieldIdStr,
        valueOf: () => fieldIdStr,
        [Symbol.toPrimitive]: () => fieldIdStr
      };
    }
  });

  doc.comparePassword = async function (cand) {
    return await bcrypt.compare(cand, item.password || '');
  };

  doc.save = async function () {
    const db = readDb();
    const collection = db[collectionName] || [];
    
    const plainDoc = { ...this };
    plainDoc._id = idStr;
    ['farmer', 'product', 'buyer'].forEach(field => {
      if (plainDoc[field]) {
        plainDoc[field] = String(plainDoc[field]);
      }
    });
    
    delete plainDoc.comparePassword;
    delete plainDoc.save;
    delete plainDoc.deleteOne;

    plainDoc.updatedAt = new Date().toISOString();

    const idx = collection.findIndex(x => String(x._id) === idStr);
    if (idx !== -1) {
      collection[idx] = plainDoc;
    } else {
      plainDoc.createdAt = plainDoc.createdAt || new Date().toISOString();
      collection.push(plainDoc);
    }

    db[collectionName] = collection;
    writeDb(db);
    return createDocWrapper(modelName, plainDoc);
  };

  doc.deleteOne = async function () {
    const db = readDb();
    const collection = db[collectionName] || [];
    db[collectionName] = collection.filter(x => String(x._id) !== idStr);
    writeDb(db);
    return { acknowledged: true, deletedCount: 1 };
  };

  return doc;
};

class MockQuery {
  constructor(promise) {
    this.promise = promise;
  }

  then(onResolve, onReject) {
    return this.promise.then(onResolve, onReject);
  }

  catch(onReject) {
    return this.promise.catch(onReject);
  }

  sort(sortObj) {
    this.promise = this.promise.then(results => {
      if (!Array.isArray(results)) return results;
      const sorted = [...results];
      if (sortObj) {
        const field = Object.keys(sortObj)[0];
        const dir = sortObj[field];
        sorted.sort((a, b) => {
          let valA = a[field];
          let valB = b[field];
          if (field === 'createdAt' || field === 'updatedAt') {
            valA = valA ? new Date(valA).getTime() : 0;
            valB = valB ? new Date(valB).getTime() : 0;
          }
          if (valA < valB) return dir === -1 ? 1 : -1;
          if (valA > valB) return dir === -1 ? -1 : 1;
          return 0;
        });
      }
      return sorted;
    });
    return this;
  }

  select(fieldsStr) {
    this.promise = this.promise.then(results => {
      if (!results) return results;
      const filterItem = (item) => {
        const copy = { ...item };
        if (typeof fieldsStr === 'string') {
          const fields = fieldsStr.split(/\s+/);
          fields.forEach(f => {
            if (f.startsWith('-')) {
              delete copy[f.substring(1)];
            }
          });
        }
        return copy;
      };
      return Array.isArray(results) ? results.map(filterItem) : filterItem(results);
    });
    return this;
  }

  populate() {
    return this;
  }
}

export const fallbackOperations = {
  find: (modelName, query) => {
    const promise = Promise.resolve().then(() => {
      const db = readDb();
      const collectionName = getCollectionName(modelName);
      const collection = db[collectionName] || [];
      const matched = collection.filter(item => matchesQuery(item, query));
      return matched.map(item => createDocWrapper(modelName, item));
    });
    return new MockQuery(promise);
  },

  findOne: (modelName, query) => {
    const promise = Promise.resolve().then(() => {
      const db = readDb();
      const collectionName = getCollectionName(modelName);
      const collection = db[collectionName] || [];
      const matched = collection.find(item => matchesQuery(item, query));
      return matched ? createDocWrapper(modelName, matched) : null;
    });
    return new MockQuery(promise);
  },

  findById: (modelName, id) => {
    const promise = Promise.resolve().then(() => {
      const db = readDb();
      const collectionName = getCollectionName(modelName);
      const collection = db[collectionName] || [];
      const matched = collection.find(item => String(item._id) === String(id));
      return matched ? createDocWrapper(modelName, matched) : null;
    });
    return new MockQuery(promise);
  },

  create: async (modelName, docOrDocs) => {
    const db = readDb();
    const collectionName = getCollectionName(modelName);
    const collection = db[collectionName] || [];

    const isArray = Array.isArray(docOrDocs);
    const docs = isArray ? docOrDocs : [docOrDocs];
    const createdDocs = [];

    for (const doc of docs) {
      const item = { ...doc };
      item._id = item._id || generateId();
      item.createdAt = new Date().toISOString();
      item.updatedAt = new Date().toISOString();

      if (modelName.toLowerCase() === 'user' && item.password) {
        if (!item.password.startsWith('$2')) {
          const salt = await bcrypt.genSalt(10);
          item.password = await bcrypt.hash(item.password, salt);
        }
      }

      collection.push(item);
      createdDocs.push(createDocWrapper(modelName, item));
    }

    db[collectionName] = collection;
    writeDb(db);

    return isArray ? createdDocs : createdDocs[0];
  },

  findByIdAndUpdate: (modelName, id, update, options) => {
    const promise = Promise.resolve().then(() => {
      const db = readDb();
      const collectionName = getCollectionName(modelName);
      const collection = db[collectionName] || [];
      const idx = collection.findIndex(item => String(item._id) === String(id));
      if (idx === -1) return null;

      const updated = applyUpdate(collection[idx], update);
      updated.updatedAt = new Date().toISOString();
      collection[idx] = updated;

      db[collectionName] = collection;
      writeDb(db);
      return createDocWrapper(modelName, updated);
    });
    return new MockQuery(promise);
  },

  findOneAndUpdate: (modelName, query, update, options) => {
    const promise = Promise.resolve().then(() => {
      const db = readDb();
      const collectionName = getCollectionName(modelName);
      const collection = db[collectionName] || [];
      const idx = collection.findIndex(item => matchesQuery(item, query));
      if (idx === -1) return null;

      const updated = applyUpdate(collection[idx], update);
      updated.updatedAt = new Date().toISOString();
      collection[idx] = updated;

      db[collectionName] = collection;
      writeDb(db);
      return createDocWrapper(modelName, updated);
    });
    return new MockQuery(promise);
  },

  findByIdAndDelete: (modelName, id) => {
    const promise = Promise.resolve().then(() => {
      const db = readDb();
      const collectionName = getCollectionName(modelName);
      const collection = db[collectionName] || [];
      const item = collection.find(x => String(x._id) === String(id));
      if (!item) return null;

      db[collectionName] = collection.filter(x => String(x._id) !== String(id));
      writeDb(db);
      return createDocWrapper(modelName, item);
    });
    return new MockQuery(promise);
  }
};
