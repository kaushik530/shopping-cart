const getProducts = async (url) => {
  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    return response.json();
  });
};

export default getProducts;
