(function(){
	const q = id => document.getElementById(id);

	let current = 10;
	const startOverlay = q('startOverlay');
	const countdownEl = q('countdown');
	const videoOverlay = q('videoOverlay');
	const snapVideo = q('snapVideo');
	const final = q('final');
	const bgMusic = q('bgMusic');

	if(final){
		final.classList.add('hidden');
		final.style.display = 'none';
	}
	if(countdownEl) countdownEl.classList.add('hidden');

	let videoStarted = false;

	function startCountdown(){
		countdownEl.textContent = current;
		countdownEl.classList.remove('hidden');

		const interval = setInterval(()=>{
			current--;
			if(current >= 1){
				countdownEl.textContent = current;
			}
			if(current < 1){
				clearInterval(interval);
				countdownEl.classList.add('fade-out');
				setTimeout(()=>{
					countdownEl.classList.add('hidden');
					startVideo();
				}, 600); 
			}
		}, 1000);
	}

	function startVideo(){
		videoOverlay.classList.remove('hidden');
		requestAnimationFrame(()=> videoOverlay.classList.add('show'));

		videoStarted = true;

		try { snapVideo.currentTime = 0; } catch(e){}
		snapVideo.play().catch(()=>{});

		snapVideo.onended = () => {
			if(!videoStarted) return;

			try{ snapVideo.muted = true; }catch(e){}
			videoOverlay.classList.remove('show');
			videoOverlay.classList.add('hidden');

			if(final){
				final.classList.remove('hidden');
				final.style.display = 'flex';
			}

            try { bgMusic.volume = 0; } catch(e){} 
            bgMusic.play().catch(()=>{});

            let fadeInterval = setInterval(() => {
                if (bgMusic.volume < 1) {
                   
                    let newVol = bgMusic.volume + 0.05;
                    if(newVol > 1) newVol = 1;
                    bgMusic.volume = newVol;
                } else {
                    clearInterval(fadeInterval);
                }
            }, 200); 
        }; 
    } 
	startOverlay.addEventListener('click', () => {
		startOverlay.style.display = 'none';

		if(final){
			final.classList.add('hidden');
			final.style.display = 'none';
		}
		videoStarted = false;

		try{
			bgMusic.volume = 0;
			bgMusic.play().then(()=>{
				bgMusic.pause();
				bgMusic.currentTime = 0;
				bgMusic.volume = 1;
			}).catch(()=>{});
		}catch(e){}

		try{ snapVideo.muted = false; }catch(e){}

		startCountdown();
	},{ once:true });
})();
