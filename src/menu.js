import bevItems from "./assets/bev/index.js";
import foodItems from "./assets/food/index.js";
import { LoremIpsum } from "lorem-ipsum";
const lorem = new LoremIpsum();
function _buildCard(image, name, description, price) {
  const itemCard = document.createElement("div");
  itemCard.classList.add("item-card");

  const itemImage = document.createElement("img");
  itemImage.src = image;
  itemImage.alt = "Dish Image";
  itemImage.classList.add("item-image");
  itemCard.appendChild(itemImage);

  const itemName = document.createElement("h3");
  itemName.classList.add("item-name");
  itemName.textContent = name;
  itemCard.appendChild(itemName);

  const itemDescription = document.createElement("p");
  itemDescription.classList.add("item-description");
  itemDescription.textContent = description;
  itemCard.appendChild(itemDescription);

  const itemPrice = document.createElement("p");
  itemPrice.classList.add("item-price");
  itemPrice.textContent = price;
  itemCard.appendChild(itemPrice);

  return itemCard;
}

export function buildMenu() {
  const contentDiv = document.getElementById("content");
  const foodSection = document.createElement("div");
  foodSection.classList.add("food-section");
  const foodHeader = document.createElement("h2");
  foodHeader.textContent = "Food Menu";
  foodSection.appendChild(foodHeader);

  const foodGrid = document.createElement("div");
  foodGrid.classList.add("food-grid");
  foodSection.appendChild(foodGrid);

  foodItems.forEach((element) => {
    foodGrid.appendChild(
      _buildCard(
        element.src,
        element.name,
        lorem.generateSentences(2),
        element.price,
      ),
    );
  });

  const bevSection = document.createElement("div");
  bevSection.classList.add("bev-section");
  const bevHeader = document.createElement("h2");
  bevHeader.textContent = "Beverage Menu";
  bevSection.appendChild(bevHeader);

  const bevScroller = document.createElement("div");
  bevScroller.classList.add("bev-scroller");
  bevSection.appendChild(bevScroller);

  bevItems.forEach((element) => {
    bevScroller.appendChild(
      _buildCard(
        element.src,
        element.name,
        lorem.generateSentences(2),
        element.price,
      ),
    );
  });
  contentDiv.appendChild(foodSection);
  contentDiv.appendChild(bevSection);
}
