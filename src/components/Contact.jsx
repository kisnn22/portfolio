import {useState,useRef} from 'react';
import {FiMail,FiGithub,FiLinkedin,FiArrowUpRight} from 'react-icons/fi';
import '../crimson/contact.css';
const email='kishan.098chauhan@gmail.com';
const channels=[{title:'Email',href:'mailto:'+email,detail:email,Icon:FiMail},{title:'GitHub',href:'https://github.com/kisnn22',detail:'kisnn22',Icon:FiGithub},{title:'LinkedIn',href:'https://linkedin.com/in/kishan-chauhan-a77758292',detail:'Kishan Chauhan',Icon:FiLinkedin}];
const initial={name:'',email:'',subject:'',message:''};
export default function Contact(){
 const [form,setForm]=useState(initial),[status,setStatus]=useState(''),[busy,setBusy]=useState(false),[copy,setCopy]=useState('');
 const sending=useRef(false);
 function change(e){if(sending.current)return;setForm(p=>({...p,[e.target.name]:e.target.value}));setStatus('')}
 const mailto='mailto:'+email+'?subject='+encodeURIComponent(form.subject)+'&body='+encodeURIComponent(form.message+'\n\nFrom: '+form.name+'\nEmail: '+form.email);
 async function copyEmail(){try{await navigator.clipboard.writeText(email);setCopy('Email copied.')}catch{setCopy('Copy unavailable. Select the email address above.')}} 
 async function submit(e){
 e.preventDefault();if(sending.current)return;
 if(Object.values(form).some(v=>!v.trim())){setStatus('Please complete every field.');return}
 sending.current=true;setBusy(true);setStatus('Sending…');
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),15000);
 try{const response=await fetch('https://formsubmit.co/ajax/'+email,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...form,_replyto:form.email,_subject:form.subject}),signal:controller.signal});const result=await response.json();
 if(!response.ok||!(result.success===true||result.success==='true'))throw Error('Submission failed');
 setStatus('Message accepted by the contact service.');setForm(initial);
 }catch{setStatus('Delivery could not be confirmed. Your draft is preserved; use the email option or try again.')}finally{clearTimeout(timeout);sending.current=false;setBusy(false)}
 }
 return <section id="contact" className="cr-chapter" aria-labelledby="contact-title"><p className="cr-kicker">07 / OPEN A CONNECTION</p><h2 id="contact-title">Let's build<br/>something<span>.</span></h2><div className="cr-contact-grid"><div><p className="cr-contact-intro">Have a project, full-stack opportunity or product idea? Let's talk about turning it into a practical digital experience.</p><div className="cr-contact-channels">{channels.map(({title,href,detail,Icon})=><a key={title} className="cr-contact-channel" href={href} target={title==='Email'?undefined:'_blank'} rel="noreferrer"><Icon size={22}/><span>{title}<small>{detail}</small></span><FiArrowUpRight/></a>)}</div><div className="cr-contact-actions"><button onClick={copyEmail}>Copy email</button><a href={import.meta.env.BASE_URL+'resume.pdf'} target="_blank" rel="noreferrer">Resume ↗</a></div><p role="status">{copy}</p></div>
 <form className="cr-contact-form" onSubmit={submit}><p className="cr-kicker">TRANSMISSION / NEW MESSAGE</p><h3>Start a conversation</h3><label>Your name<input name="name" disabled={busy} autoComplete="name" required maxLength={100} value={form.name} onChange={change}/></label><label>Email address<input name="email" disabled={busy} type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={change}/></label><label>Subject<input name="subject" disabled={busy} required maxLength={150} value={form.subject} onChange={change}/></label><label>Message<textarea name="message" disabled={busy} rows={5} required maxLength={2000} value={form.message} onChange={change}/></label><p className="cr-contact-count">{form.message.length}/2000</p><p className="cr-hint">Submitting sends these details through FormSubmit. Alternatively, open your own email app.</p><div className="cr-contact-actions"><button className="cr-send" type="submit" disabled={busy}>{busy?'Sending…':'Send message ↗'}</button><a href={mailto}>Open email app</a></div><p className="cr-contact-status" role="status">{status}</p></form></div></section>
}
