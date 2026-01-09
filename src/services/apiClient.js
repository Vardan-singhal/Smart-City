// Mock API client for simulating network requests
export const apiClient = {
  delay: (ms = 500) =>
    new Promise((resolve) => setTimeout(resolve, ms)),

  async request({ url, method = 'GET', data, shouldFail = false }) {
    await this.delay();

    // Simulate error
    if (shouldFail) {
      return Promise.reject({
        status: 500,
        message: 'Mock API Error',
      });
    }

    return {
      status: 200,
      message: 'Success',
      data: data ?? [],
    };
  },

  get(url) {
    return this.request({ url, method: 'GET' });
  },

  post(url, data) {
    return this.request({ url, method: 'POST', data });
  },

  put(url, data) {
    return this.request({ url, method: 'PUT', data });
  },

  delete(url) {
    return this.request({ url, method: 'DELETE', data: null });
  },
};
