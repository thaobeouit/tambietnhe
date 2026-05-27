// COUNTDOWN

const targetDate =
new Date("June 1, 2026 00:00:00").getTime();

setInterval(() => {

  const now = new Date().getTime();

  const distance = targetDate - now;

  const days =
  Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours =
  Math.floor((distance %
  (1000 * 60 * 60 * 24)) /
  (1000 * 60 * 60));

  const minutes =
  Math.floor((distance %
  (1000 * 60 * 60)) /
  (1000 * 60));

  const seconds =
  Math.floor((distance %
  (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days;

  document.getElementById("hours").innerHTML = hours;

  document.getElementById("minutes").innerHTML = minutes;

  document.getElementById("seconds").innerHTML = seconds;

},1000);

// ===== AUTO PLAY MUSIC =====

const bgMusic =
document.getElementById("bgMusic");

window.addEventListener("load", () => {

  const playPromise = bgMusic.play();

  if(playPromise !== undefined){

    playPromise.catch(() => {

      // Nếu bị Chrome chặn
      // click lần đầu sẽ phát

      document.addEventListener("click", () => {

        bgMusic.play();

      }, { once:true });

    });

  }

});
// MEMBER SLIDER

const slider =
document.getElementById("memberSlider");

function slideRight(){

  slider.scrollLeft += 320;
}

function slideLeft(){

  slider.scrollLeft -= 320;
}



// LÁ RƠI

function createLeaf(){

  const leaf =
  document.createElement("div");

  leaf.innerHTML = "🍃";

  leaf.style.position = "fixed";

  leaf.style.left =
  Math.random() * window.innerWidth + "px";

  leaf.style.top = "-20px";

  leaf.style.fontSize =
  Math.random() * 20 + 10 + "px";

  leaf.style.opacity = 0.7;

  leaf.style.zIndex = "9999";

  document.body.appendChild(leaf);

  let topPos = -20;

  const fall = setInterval(() => {

    topPos += 3;

    leaf.style.top = topPos + "px";

    if(topPos > window.innerHeight){

      clearInterval(fall);

      leaf.remove();
    }

  },30);
}

setInterval(createLeaf,500);
// ===== AUTO PAUSE MUSIC =====

const music =
document.getElementById("bgMusic");

const memoryVideo =
document.getElementById("memoryVideo");

memoryVideo.addEventListener("play", () => {

  music.pause();

});

memoryVideo.addEventListener("pause", () => {

  music.play();

});

memoryVideo.addEventListener("ended", () => {

  music.play();

});
// ===== AUTO PLAY VIDEO WHEN SCROLL =====

const observer =
new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      memoryVideo.play();

    }else{

      memoryVideo.pause();
    }

  });

},{ threshold:0.6 });

observer.observe(memoryVideo);