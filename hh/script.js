<script>
const mainImg = document.getElementById('mainImg');
const thumbs = document.querySelectorAll('.thumbs img');

thumbs.forEach(thumb = {
  thumb.addEventListener('click', () => {
    mainImg.src = thumb.src;
    thumbs.forEach(t => t.classList.remove('selected'));
    thumb.classList.add('selected');
  })
});
</script>
