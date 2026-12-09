    function showPubs(id) {
      // id=0 => "Selected"; id=1 => "All"
      document.querySelectorAll('.paper-preview').forEach(stopPaperPreview);

      if (id == 0) {
        document.getElementById('pubs_selected').classList.remove('hidden');
        document.getElementById('pubs_by_date').classList.add('hidden');
        document.getElementById('select0').style = 'text-decoration:underline;';
        document.getElementById('select1').style = '';
        document.getElementById('select0').setAttribute('aria-pressed', 'true');
        document.getElementById('select1').setAttribute('aria-pressed', 'false');
      } else {
        document.getElementById('pubs_selected').classList.add('hidden');
        document.getElementById('pubs_by_date').classList.remove('hidden');
        document.getElementById('select1').style = 'text-decoration:underline;';
        document.getElementById('select0').style = '';
        document.getElementById('select1').setAttribute('aria-pressed', 'true');
        document.getElementById('select0').setAttribute('aria-pressed', 'false');
      }

      // Save user’s choice
      sessionStorage.setItem('activeTab', id);
    }

    function stopPaperPreview(preview) {
      const video = preview.querySelector('.paper-preview-video');
      preview.classList.remove('is-playing');
      video.pause();
      if (video.readyState >= 1) video.currentTime = 0;
    }

    function initPaperPreviews() {
      document.querySelectorAll('.paper-preview').forEach(function(preview) {
        const video = preview.querySelector('.paper-preview-video');
        const row = preview.closest('tr');

        function showVideoWhenReady() {
          if (row.matches(':hover') && !document.hidden && !video.paused) {
            preview.classList.add('is-playing');
          }
        }

        function startPreview() {
          preview.classList.remove('is-playing');
          const playPromise = video.play();
          if (playPromise) {
            playPromise.catch(function() {
              preview.classList.remove('is-playing');
            });
          }
        }

        row.addEventListener('mouseenter', startPreview);
        row.addEventListener('mouseleave', function() {
          stopPaperPreview(preview);
        });
        video.addEventListener('playing', showVideoWhenReady);
        video.addEventListener('waiting', function() {
          preview.classList.remove('is-playing');
        });
        video.addEventListener('error', function() {
          preview.classList.remove('is-playing');
        });
      });
    }

    window.addEventListener('DOMContentLoaded', function() {
      let activeTab = sessionStorage.getItem('activeTab');
      if (activeTab === null) {
        activeTab = 1;
      }
      showPubs(activeTab);
      initPaperPreviews();

      document.addEventListener('visibilitychange', function() {
        if (document.hidden) document.querySelectorAll('.paper-preview').forEach(stopPaperPreview);
      });
    });
