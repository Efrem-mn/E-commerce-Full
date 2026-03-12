
      searchInput.addEventListener("input", () => renderProducts());
      searchBtn.addEventListener("click", () => renderProducts());

      cameraBtn.addEventListener("click", () => imgInput.click());
      imgInput.addEventListener("change", (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        const words = file.name.toLowerCase().split(/[\s_\-\.]+/);
        const matched = PRODUCTS.filter((p) =>
          words.some(
            (w) =>
              p.name.toLowerCase().includes(w) ||
              p.category.toLowerCase().includes(w)
          )
        );
        if (matched.length > 0) {
          categoryFilter.value = matched[0].category;
          searchInput.value = matched[0].name.split(" ")[0];
          showPage("home");
          renderProducts();
        } else {
          alert(
            "Image selected: " +
              file.name +
              "\nNo automatic match found in demo. Integrate an image-recognition backend for full feature."
          );
        }
      });
document.getElementById('categoryFilter').addEventListener('change', (e) => {
    console.log("Filtering by:", e.target.value);
    
});
const categories = ['Electronics', 'Clothing', 'Furniture', 'Toys', 'Books', 'Jewelry', 'Accessory'];
const selectElement = document.getElementById('categoryFilter');

categories.forEach(cat => {
  const option = document.createElement('option');
  option.value = cat.toLowerCase();
  option.textContent = cat;        
  selectElement.appendChild(option);
});

