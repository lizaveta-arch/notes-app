import { ref } from 'vue';

export function useRequest() {
  const data = ref(null);
  const error = ref(null);
  const isInit = ref(true);
  const isLoading = ref(false);
  const isLoaded = ref(false);
  const isError = ref(false);

  async function request({ url, method = 'GET', headers = {}, query = null, body = null }) {
    isInit.value = false;
    isLoading.value = true;
    isLoaded.value = false;
    isError.value = false;
    error.value = null;

    try {
      let fullUrl = url;
      if (query) {
        const params = new URLSearchParams(query).toString();
        fullUrl += `?${params}`;
      }

      const options = {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers
        }
      };

      if (body) {
        options.body = JSON.stringify(body);
      }

      const response = await fetch(fullUrl, options);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      data.value = result;
      isLoaded.value = true;
      return result;
    } catch (err) {
      error.value = err.message;
      isError.value = true;
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  return {
    request,
    data,
    error,
    isInit,
    isLoading,
    isLoaded,
    isError
  };
}