'use client';
import {useState} from 'react';
export default function Share(){const [msg,M]=useState('');return <><button className="secondary" onClick={async()=>{try{await navigator.clipboard.writeText(location.href);M('Link copied')}catch{M('Copy the URL from your address bar.')}}}>Copy profile link</button><span role="status">{msg}</span></>}
