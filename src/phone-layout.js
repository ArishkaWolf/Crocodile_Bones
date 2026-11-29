export function isPhoneViewport({width,height,userAgent='',mobile,coarse=false}) {
  // iPad and Android tablets can have a short browser viewport too.
  const tablet=/iPad|Tablet/i.test(userAgent)||/Android/i.test(userAgent)&&!/Mobile/i.test(userAgent);
  const phone=mobile??/iPhone|iPod|Android.*Mobile|Windows Phone/i.test(userAgent);
  return !tablet&&phone&&coarse&&width>height&&height<=500;
}

export function bindPhoneLayout(win=window) {
  const pointer=win.matchMedia('(pointer: coarse)');
  const update=()=>win.document.documentElement.classList.toggle('phone-layout',isPhoneViewport({
    width:win.innerWidth,height:win.innerHeight,userAgent:win.navigator.userAgent,
    mobile:win.navigator.userAgentData?.mobile,coarse:pointer.matches||win.navigator.maxTouchPoints>0,
  }));
  update();win.addEventListener('resize',update);pointer.addEventListener?.('change',update);
}
