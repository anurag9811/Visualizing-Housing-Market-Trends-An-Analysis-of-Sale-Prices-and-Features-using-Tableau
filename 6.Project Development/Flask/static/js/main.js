console.log("Housing Market Trends App Loaded Successfully!");

(function(){
	function adjustTableauEmbeds(){
		var placeholders = document.querySelectorAll('.tableauPlaceholder');
		placeholders.forEach(function(div){
			var viz = div.querySelector('object.tableauViz');
			if(!viz) return;
				var w = div.offsetWidth;
				// set width to fill container and compute height via aspect ratio per viz
				viz.style.width = '100%';
				var ratio = 0.75; // default height/width
				if(div.id === 'viz1770958108758'){
					// dashboard: original embed used 1000x827
					ratio = 827 / 1000;
				} else if(div.id === 'viz1770958271938'){
					// story: original embed used 1016x991
					ratio = 991 / 1016;
				}
				var height = Math.round(w * ratio);
				viz.style.height = height + 'px';
		});
	}

	var resizeTimer;
	window.addEventListener('resize', function(){
		clearTimeout(resizeTimer);
		resizeTimer = setTimeout(adjustTableauEmbeds, 150);
	});

	window.addEventListener('DOMContentLoaded', function(){
		adjustTableauEmbeds();

		// initialize smooth scrolling and active nav highlighting
		(function initNavigation(){
			var navLinks = document.querySelectorAll('.navbar .nav-link');
			navLinks.forEach(function(link){
				link.addEventListener('click', function(e){
					var href = this.getAttribute('href');
					if(href && href.startsWith('#')){
						e.preventDefault();
						var target = document.querySelector(href);
						if(target){
							target.scrollIntoView({ behavior: 'smooth', block: 'start' });
							history.replaceState(null, '', href);
						}
					}
				});
			});

			var sections = document.querySelectorAll('section[id]');
			if(sections.length){
				var observer = new IntersectionObserver(function(entries){
					entries.forEach(function(entry){
							if(entry.isIntersecting){
							var id = entry.target.id;
							navLinks.forEach(function(l){
								l.classList.toggle('active', l.getAttribute('href') === ('#' + id));
							});
							// also toggle internal about-card nav if present
							var aboutLinks = document.querySelectorAll('.about-header nav a');
							aboutLinks.forEach(function(al){
								al.classList.toggle('active', al.getAttribute('href') === ('#' + id));
							});

								// add fade-in class to the section
								entry.target.classList.add('in-view');
						}
							else {
								// remove class when leaving (keeps animations consistent)
								entry.target.classList.remove('in-view');
							}
					});
				}, { root: null, rootMargin: '-20% 0px -60% 0px', threshold: 0 });

				sections.forEach(function(s){ observer.observe(s); });
			}
		})();
	});
})();
