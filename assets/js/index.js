const title = document.querySelectorAll('.faq .title');
const textTitle = document.querySelectorAll('.faq p');
title.forEach((item, index) => {
  item.addEventListener('click', () => {
    if(textTitle[index].style.display === 'block') {
      textTitle[index].style.display = 'none';
    } else {
      textTitle[index].style.display = 'block';
    }
  });
});