const carouselData = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  image: `/images/carousel/carousel${index + 1}.jpeg`,
}));

export default carouselData;