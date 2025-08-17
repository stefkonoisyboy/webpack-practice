import peacock from "./peacock.jpeg";

export const restaurant = {
  name: "The Great Restaurant",
  location: "123 Food St, Flavor Town",
  cuisine: "International",
  rating: 4.5,
  reviews: [
    {
      user: "John Doe",
      comment: "Amazing food and great service!",
      rating: 5,
    },
    {
      user: "Jane Smith",
      comment: "The ambiance was lovely, but the food was just okay.",
      rating: 3,
    },
  ],
};

const img = document.createElement("img");
img.src = peacock;

document.body.appendChild(img);
