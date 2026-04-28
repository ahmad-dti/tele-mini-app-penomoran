const API_URL = import.meta.env.VITE_API_URL;

export const api = {
  getClassTree: async () => {
    const res = await fetch(`${API_URL}?action=get_class_tree`);
    return res.json();
  },

  createRequest: async (payload) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        action: "create_request",
        payload
      })
    });

    return res.json();
  }
};