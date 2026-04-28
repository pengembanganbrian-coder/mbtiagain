
import React, {useMemo, useRef, useState} from "react";
import { createRoot } from "react-dom/client";
import { mbtiDescriptions } from "./mbtiData";
import "./styles.css";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const pairs = [
  {left:"I", right:"E", leftName:"Introversion", rightName:"Extraversion", label:"CARA ANDA MENGARAHKAN DAN MENERIMA ENERGI."},
  {left:"S", right:"N", leftName:"Sensing", rightName:"Intuition", label:"CARA ANDA MENGUMPULKAN INFORMASI."},
  {left:"T", right:"F", leftName:"Thinking", rightName:"Feeling", label:"CARA ANDA MEMUTUSKAN DAN MEMBUAT KESIMPULAN."},
  {left:"J", right:"P", leftName:"Judging", rightName:"Perceiving", label:"CARA ANDA MENDEKATI DUNIA LUAR."}
];

const introText = "Laporan interpretasi Myers-Briggs Type Indicator ini dirancang untuk membantu Anda memahami hasil penilaian Anda pada Myers-Briggs Type Indicator ® (MBTI®). Penilaian ini mengidentifikasi dari 16 jenis kepribadian yang berbeda, dan yang paling menggambarkan diri Anda adalah:";

const generalInfo = [
  "MBTI dikembangkan oleh Isabel Briggs Myers dan ibunya, Katharine Cook Briggs. Mereka menciptakan penilaian berdasarkan teori tipe kepribadian yang dikemukakan oleh psikolog Carl Jung. Tujuan mereka adalah untuk membantu orang memahami bagaimana secara alami menerima perbedaan yang sehat dalam cara orang mengarahkan dan menerima energi, mengumpulkan informasi, memutuskan dan membuat kesimpulan, dan mendekati dunia luar.",
  "Pertanyaan-pertanyaan pada penilaian MBTI dirancang agar ketika Anda menanggapi pertanyaan, Anda menunjukkan preferensi salah satu dari empat pasangan yang berkebalikan yang Anda lebih memilih."
];

const preferenceInfo = [
  ["E", "Extraversion.", "Orang yang lebih memilih Extraversion cenderung mengarahkan energi mereka terhadap dunia luar dan mendapatkan energi dengan berinteraksi dengan orang-orang dan mengambil tindakan."],
  ["I", "Introversion.", "Orang yang lebih memilih Introversion cenderung mengarahkan energi mereka terhadap dunia dalam diri mereka dan mendapatkan energi dengan merefleksikan ide-ide dan pengalaman mereka."],
  ["S", "Sensing.", "Orang yang lebih memilih Sensing cenderung menerima informasi yang nyata dan nyata. Mereka fokus terutama pada apa yang mereka persepsikan dengan cara menggunakan panca indera."],
  ["N", "Intuition.", "Orang yang lebih memilih Intuition cenderung menerima informasi dengan melihat gambaran besar. Mereka fokus terutama pada pola dan hubungan timbal balik yang mereka lihat."],
  ["T", "Thinking.", "Orang yang lebih memilih Thinking biasanya mendasarkan keputusan dan kesimpulan mereka pada logika, dengan akurasi dan kebenaran obyektif sebagai tujuan utama."],
  ["F", "Feeling.", "Orang yang lebih memilih Feeling biasanya mendasarkan keputusan dan kesimpulan mereka pada nilai-nilai pribadi dan sosial, dengan pemahaman dan harmoni sebagai tujuan utama."],
  ["J", "Judging.", "Orang yang lebih memilih Judging biasanya membuat kesimpulan cepat dan ingin melanjutkan, dan melakukan secara terorganisir, pendekatannya terencana."],
  ["P", "Perceiving.", "Orang yang lebih memilih Perceiving biasanya mencari informasi lebih lanjut sebelum membuat kesimpulan dan melakukan secara spontan, pendekatannya fleksibel."]
];

const sectionOrder = [
  "DOMINAN", "KARAKTERISITIK UMUM", "KEKUATAN", "RELATIONSHIP", "PENGAMBILAN KEPUTUSAN", "MEMPERLAKUKAN INFORMASI", "GAYA KOMUNIKASI", "FAKTOR KEPUASAN", "PEMIMPIN & PENGIKUT", "PERILAKU SAAT KECEWA/STRES", "PERILAKU SAAT DEPRESI/STRES BERAT", "PANDANGAN ORANG AWAM", "YANG PERLU DIWASPADAI", "SARAN"
];

function today(){return new Date().toLocaleDateString("id-ID",{day:"2-digit",month:"long",year:"numeric"});}
function toNum(v){return Math.max(0, Math.min(15, Number(v || 0)));}
function preferenceName(letter){
  const map={I:"Introversion",E:"Extraversion",S:"Sensing",N:"Intuition",T:"Thinking",F:"Feeling",J:"Judging",P:"Perceiving"};
  return map[letter] || letter;
}

function App(){
  const [bio,setBio]=useState({nama:"",nip:"",jabatan:"",unit:"SEKRETARIAT DJBC",tanggal:today()});
  const [scores,setScores]=useState({I:"",E:"",S:"",N:"",T:"",F:"",J:"",P:""});
  const reportRef=useRef(null);

  const result=useMemo(()=>{
    const type = pairs.map(p => toNum(scores[p.left]) > toNum(scores[p.right]) ? p.left : p.right).join("");
    const prefs = type.split("").map(preferenceName);
    const validity = pairs.map(p => ({...p,total:toNum(scores[p.left])+toNum(scores[p.right]),ok:toNum(scores[p.left])+toNum(scores[p.right])===15,delta:toNum(scores[p.right])-toNum(scores[p.left])}));
    return {type,prefs,desc:mbtiDescriptions[type] || {},validity};
  },[scores]);

  function setScore(k,v){setScores({...scores,[k]:String(toNum(v))});}

  async function downloadPdf(){
    const el=reportRef.current;
    const canvas=await html2canvas(el,{scale:2,useCORS:true,backgroundColor:"#ffffff"});
    const img=canvas.toDataURL("image/png");
    const pdf=new jsPDF("p","mm","a4");
    const pageW=210,pageH=297;
    const imgH=canvas.height*pageW/canvas.width;
    let y=0;
    pdf.addImage(img,"PNG",0,y,pageW,imgH);
    let remaining=imgH-pageH;
    while(remaining>0){
      y-=pageH;
      pdf.addPage();
      pdf.addImage(img,"PNG",0,y,pageW,imgH);
      remaining-=pageH;
    }
    pdf.save(`Laporan-MBTI-${bio.nama || result.type}.pdf`);
  }

  return <div className="app">
    <aside className="panel no-print">
      <div className="panel-title">Input DATA</div>
      {[ ["nama","NAMA"],["nip","NIP"],["jabatan","JABATAN"],["unit","UNIT KERJA"],["tanggal","TANGGAL"] ].map(([k,l])=><label className="field" key={k}>{l}<input value={bio[k]} onChange={e=>setBio({...bio,[k]:e.target.value})}/></label>)}
      <div className="panel-title small">HASIL SKORING</div>
      {pairs.map(p=><div className="score-card" key={p.left+p.right}>
        <div className="score-line"><strong>{p.left}</strong><input type="number" min="0" max="15" value={scores[p.left]} onChange={e=>setScore(p.left,e.target.value)}/><strong>{p.right}</strong><input type="number" min="0" max="15" value={scores[p.right]} onChange={e=>setScore(p.right,e.target.value)}/></div>
        <div className={toNum(scores[p.left])+toNum(scores[p.right])===15?"valid ok":"valid bad"}>{toNum(scores[p.left])+toNum(scores[p.right])===15?"Input Benar":"Input Salah"} — total {toNum(scores[p.left])+toNum(scores[p.right])}/15</div>
      </div>)}
      <button onClick={()=>window.print()}>Print / Save PDF</button>
      <button className="secondary" onClick={downloadPdf}>Download PDF</button>
    </aside>

    <main className="paper" ref={reportRef}>
      <section className="cover-head">
        <h1>MYERS-BRIGGS TYPE INDICATOR</h1>
        <h2>INTERPRETIVE REPORT</h2>
      </section>

      <section className="identity">
        {[ ["NAMA",bio.nama],["NIP",bio.nip],["JABATAN",bio.jabatan],["UNIT KERJA",bio.unit],["TANGGAL",bio.tanggal] ].map(([l,v])=><React.Fragment key={l}><b>{l}</b><span>:</span><span>{v || "-"}</span></React.Fragment>)}
      </section>

      <p className="intro">{introText}</p>

      <div className="excel-row">
        <div className="row-label">TIPE KEPRIBADIAN</div>
        <div className="type-letters">{result.type.split("").join("  ")}</div>
      </div>
      <div className="excel-row">
        <div className="row-label">PREFERENSI</div>
        <div>{result.prefs.join(" - ")}</div>
      </div>

      <section className="chart-box">
        <h3>GRAFIK PREFERENSI</h3>
        {result.validity.map(v=>{
          const max=15;
          const leftPct=toNum(scores[v.left])/max*50;
          const rightPct=toNum(scores[v.right])/max*50;
          return <div className="axis-row" key={v.left+v.right}>
            <span className="edge">{v.left}</span>
            <div className="axis"><div className="mid"></div><span className="leftbar" style={{width:`${leftPct}%`}}></span><span className="rightbar" style={{width:`${rightPct}%`}}></span></div>
            <span className="edge">{v.right}</span>
          </div>
        })}
      </section>

      {result.validity.some(v=>!v.ok) && <div className="warning">Perhatian: ada pasangan skor yang belum berjumlah 15. Di Excel statusnya akan terbaca “Input Salah”.</div>}

      <section className="about-mbti">
        {generalInfo.map((p,i)=><p key={i}>{p}</p>)}
        <h3>MBTI <span>INTERPRETASI</span></h3>
        {pairs.map(pair=><div className="pref-block" key={pair.label}>
          <h4>{pair.label}</h4>
          {preferenceInfo.filter(x=>x[0]===pair.left || x[0]===pair.right).map(([letter,title,text])=><div className="pref-line" key={letter}><b>{letter}</b><div><strong>{title}</strong><p>{text}</p></div></div>)}
        </div>)}
      </section>

      <section className="desc-section">
        {sectionOrder.map(section=>{
          const items=(result.desc[section]||[]).filter(Boolean);
          if(!items.length) return null;
          return <article className="report-section" key={section}>
            <h3>{section}</h3>
            <ol>{items.map((item,i)=><li key={i}>{item}</li>)}</ol>
          </article>
        })}
      </section>
    </main>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
