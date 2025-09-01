exports.httpGet = async (url, options = {}) => {
  try {
    const response = await fetch(url, { ...options });

    if (!response.ok) {
      throw new Error(`HTTP GET Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Request failed: ${error}`);
    return { error: error.message };
  }
};
