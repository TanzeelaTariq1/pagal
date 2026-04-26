import { Product, Order, Category, Review } from '../types';

const API_BASE = '/api';

const getHeaders = (headers: Record<string, string> = {}) => {
  const token = localStorage.getItem('terntech_token');
  const authHeader = token ? { 'Authorization': `Bearer ${token}` } : {};
  return {
    ...authHeader,
    ...headers
  };
};

const handleResponse = async (res: Response) => {
  if (!res.ok) {
    let errorDetail = '';
    try {
      const errorBody = await res.json();
      errorDetail = errorBody.details || errorBody.error || JSON.stringify(errorBody);
    } catch {
      try {
        errorDetail = await res.text();
      } catch {
        errorDetail = 'Unknown Error';
      }
    }
    console.error(`❌ API Error (${res.status}):`, errorDetail);
    throw new Error(errorDetail || `Request failed with status ${res.status}`);
  }
  return res.json();
};

export const api = {
  products: {
    getAll: async (): Promise<Product[]> => {
      const res = await fetch(`${API_BASE}/products`, {
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    getById: async (id: string): Promise<Product> => {
      const res = await fetch(`${API_BASE}/products/${id}`, {
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    create: async (data: Partial<Product>): Promise<Product> => {
      const res = await fetch(`${API_BASE}/products`, {
        method: 'POST',
        headers: getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    update: async (id: string, data: Partial<Product>): Promise<Product> => {
      const res = await fetch(`${API_BASE}/products/${id}`, {
        method: 'PUT',
        headers: getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    delete: async (id: string): Promise<void> => {
      const res = await fetch(`${API_BASE}/products/${id}`, { 
        method: 'DELETE',
        headers: getHeaders()
      });
      await handleResponse(res);
    }
  },
  warranties: {
    getAll: async (): Promise<any[]> => {
      const res = await fetch(`${API_BASE}/warranties`, {
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    create: async (data: any): Promise<any> => {
      const res = await fetch(`${API_BASE}/warranties`, {
        method: 'POST',
        headers: getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    update: async (id: string, data: any): Promise<any> => {
      const res = await fetch(`${API_BASE}/warranties/${id}`, {
        method: 'PUT',
        headers: getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    }
  },
  categories: {
    getAll: async (): Promise<Category[]> => {
      const res = await fetch(`${API_BASE}/categories`, {
        headers: getHeaders()
      });
      return handleResponse(res);
    }
  },
  orders: {
    getAll: async (): Promise<Order[]> => {
      const res = await fetch(`${API_BASE}/orders`, {
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    getByUser: async (userId: string): Promise<Order[]> => {
      const res = await fetch(`${API_BASE}/orders/user/${userId}`, {
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    create: async (data: Partial<Order>): Promise<Order> => {
      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    update: async (id: string, data: Partial<Order>): Promise<Order> => {
      const res = await fetch(`${API_BASE}/orders/${id}`, {
        method: 'PUT',
        headers: getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    }
  },
  settings: {
    get: async (key: string): Promise<any> => {
      const res = await fetch(`${API_BASE}/settings/${key}`, {
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    save: async (key: string, data: any): Promise<void> => {
      const res = await fetch(`${API_BASE}/settings/${key}`, {
        method: 'POST',
        headers: getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(data),
      });
      await handleResponse(res);
    }
  },
  reviews: {
    getByProduct: async (productId: string): Promise<Review[]> => {
      const res = await fetch(`${API_BASE}/reviews/${productId}`, {
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    create: async (data: any): Promise<Review> => {
      const res = await fetch(`${API_BASE}/reviews`, {
        method: 'POST',
        headers: getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    }
  },
  cart: {
    get: async (): Promise<any> => {
      const res = await fetch(`${API_BASE}/cart`, {
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    sync: async (items: any[]): Promise<any> => {
      const res = await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ items }),
      });
      return handleResponse(res);
    }
  },
  wishlist: {
    get: async (): Promise<any> => {
      const res = await fetch(`${API_BASE}/wishlist`, {
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    sync: async (products: any[]): Promise<any> => {
      const res = await fetch(`${API_BASE}/wishlist`, {
        method: 'POST',
        headers: getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ products }),
      });
      return handleResponse(res);
    }
  },
  auth: {
    register: async (data: any): Promise<any> => {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    login: async (data: any): Promise<any> => {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: getHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    getMe: async (token: string): Promise<any> => {
      const res = await fetch(`${API_BASE}/auth/me`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      return handleResponse(res);
    }
  }
};
