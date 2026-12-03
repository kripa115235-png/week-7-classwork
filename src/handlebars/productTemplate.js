// Import the Handlebars library
import Handlebars from "handlebars";

// Register a custom helper to format product prices
Handlebars.registerHelper("formatCurrency", function (price) {
  return "$" + Number(price).toFixed(2);
});

// Create a Handlebars template for the lipstick product
const productTemplate = Handlebars.compile(`
  <div class="product-card">

    <div class="product-image">
      <img src="{{thumbnail}}" alt="{{title}}" />
    </div>

    <div class="product-details">

      <p class="brand">{{brand}}</p>

      <h2>{{title}}</h2>

      <p class="price">
        {{formatCurrency price}}
      </p>

      <p class="discount">
        {{discountPercentage}}% OFF
      </p>

      <div class="tags-section">
        <h3>Product Tags</h3>

        <div class="tags">
          {{#each tags}}
            <span class="tag {{#if @first}}first-tag{{/if}}">
              {{this}}
            </span>
          {{/each}}
        </div>
      </div>

    </div>
  </div>
`);

// Export the function to generate product HTML
export default function renderProduct(product) {
  return productTemplate(product);
}