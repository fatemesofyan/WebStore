'use client';
import {useState} from 'react';
export default function ShareArticle({title}) {
  const [message,setMessage]=useState('');
  async function share() {
    try {
      if(navigator.share) await navigator.share({title,url:window.location.href});
      else {await navigator.clipboard.writeText(window.location.href);setMessage('لینک مقاله کپی شد.');}
    } catch(error) {if(error.name!=='AbortError') setMessage('لینک را از نوار آدرس مرورگر کپی کنید.');}
  }
  return <div className="my-4"><button type="button" onClick={share} className="rounded-lg border border-border-default px-4 py-2 text-sm text-brand-ink">اشتراک‌گذاری مقاله</button><span role="status" className="ms-3 text-sm">{message}</span></div>;
}
