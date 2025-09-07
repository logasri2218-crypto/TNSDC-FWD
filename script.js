<script>
    document.addEventListener("DOMContentLoaded", () => {
      const profilePhoto = document.getElementById("profilePhoto");
      const aboutBox = document.getElementById("aboutBox");
      profilePhoto.addEventListener("click", () => {
        aboutBox.classList.toggle("show");
      });

      const tabButtons = document.querySelectorAll('.tab-btn');
      const tabSections = document.querySelectorAll('section');
      tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelector('.tab-btn.active').classList.remove('active');
          btn.classList.add('active');
          tabSections.forEach(sec => sec.classList.remove('active'));
          document.getElementById(btn.getAttribute('data-tab')).classList.add('active');
        });
      });
    });
    function toggleDarkMode() {
      document.body.classList.toggle('dark-mode');
    }
  </script>