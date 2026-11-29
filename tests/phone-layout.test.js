import test from 'node:test';
import assert from 'node:assert/strict';
import {isPhoneViewport,bindPhoneLayout} from '../src/phone-layout.js';

test('right-side player rail is restricted to landscape phones, including small and large models',()=>{
  for(const [width,height] of [[568,320],[667,375],[844,390],[932,430],[1032,480]]){
    assert.equal(isPhoneViewport({width,height,mobile:true,coarse:true,userAgent:'Android Mobile'}),true);
  }
  assert.equal(isPhoneViewport({width:390,height:844,mobile:true,coarse:true}),false);
  assert.equal(isPhoneViewport({width:1200,height:700,mobile:true,coarse:true}),false);
});
test('PCs and tablets keep their layout even with a short viewport or a touch screen',()=>{
  for(const userAgent of ['Windows NT 10.0','Macintosh','iPad Mobile Safari','Android 14; Tablet','Android 13; SM-T500']){
    assert.equal(isPhoneViewport({width:844,height:390,userAgent,coarse:true}),false,userAgent);
  }
  assert.equal(isPhoneViewport({width:1024,height:480,userAgent:'iPad Mobile Safari',coarse:true,mobile:true}),false);
  assert.equal(isPhoneViewport({width:844,height:390,mobile:false,coarse:true}),false);
  assert.equal(isPhoneViewport({width:844,height:390,mobile:true,coarse:false}),false);
});
test('phone binding removes the layout on rotation and enables it again when landscape returns',()=>{
  const listeners={},classes=new Set(),win={innerWidth:844,innerHeight:390,navigator:{userAgent:'iPhone',maxTouchPoints:5},matchMedia:()=>({matches:true,addEventListener(){}}),addEventListener:(name,fn)=>listeners[name]=fn,document:{documentElement:{classList:{toggle(name,on){on?classes.add(name):classes.delete(name);}}}}};
  bindPhoneLayout(win);assert.equal(classes.has('phone-layout'),true);
  win.innerWidth=390;win.innerHeight=844;listeners.resize();assert.equal(classes.has('phone-layout'),false);
  win.innerWidth=844;win.innerHeight=390;listeners.resize();assert.equal(classes.has('phone-layout'),true);
});
