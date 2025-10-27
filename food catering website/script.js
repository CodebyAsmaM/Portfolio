const images = ['burger.jpg', 'late.jpg']; // Add more image URLs as needed
let currentIndex = 0;

function changeImage() {
  const imageElement = document.getElementById('image');
  currentIndex = (currentIndex + 1) % images.length;
  imageElement.src = images[currentIndex];
}

// Change image every 3 seconds (adjust as needed)
setInterval(changeImage, 3000);