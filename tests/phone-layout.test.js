import test from 'node:test';
import assert from 'node:assert/strict';
import {isPhoneViewport,bindPhoneLayout} from '../src/phone-layout.js';

test('compact player profile is restricted to landscape phones, including small and large models',()=>{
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

test('device transitions notify the UI once to refresh compact and classic profiles',()=>{
  const listeners={},classes=new Set(),events=[];
  const win={innerWidth:844,innerHeight:390,navigator:{userAgent:'iPhone',maxTouchPoints:5},
    matchMedia:()=>({matches:true,addEventListener(){}}),addEventListener:(name,fn)=>listeners[name]=fn,
    document:{dispatchEvent:event=>events.push(event.type),documentElement:{classList:{
      contains:name=>classes.has(name),toggle(name,on){on?classes.add(name):classes.delete(name);}
    }}}};
  bindPhoneLayout(win);assert.equal(classes.has('phone-layout'),true);assert.deepEqual(events,['phone-layout-change']);
  listeners.resize();assert.equal(events.length,1);
  win.innerWidth=390;win.innerHeight=844;listeners.resize();assert.equal(classes.has('phone-layout'),false);assert.equal(events.length,2);
  win.innerWidth=844;win.innerHeight=390;listeners.resize();assert.equal(classes.has('phone-layout'),true);assert.equal(events.length,3);
});
