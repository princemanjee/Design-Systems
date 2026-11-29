(function(){
const {Panel,Card,Button,Badge,Input,Select,Textarea,Checkbox,Radio,ListRow,Dialog,Tabs}=window.GL;
const STEPS=[['details','Your details'],['address','Address'],['documents','Documents'],['review','Review']];
function KycScreen({go,toast}){
  const [step,setStep]=React.useState(0);
  const [f,setF]=React.useState({first:'',last:'',dob:'',nationality:'',line1:'',city:'',postcode:'',country:'',doc:'passport',number:'',notes:'',consent:false});
  const [tried,setTried]=React.useState(false);
  const [confirm,setConfirm]=React.useState(false);
  const [done,setDone]=React.useState(false);
  const set=k=>e=>setF(p=>({...p,[k]:e.target.type==='checkbox'?e.target.checked:e.target.value}));
  const need={0:['first','last','dob','nationality'],1:['line1','city','postcode','country'],2:['number'],3:[]}[step];
  const err=k=>tried&&!f[k]?'Required':undefined;
  const next=()=>{if(need.some(k=>!f[k])){setTried(true);return;}setTried(false);setStep(s=>s+1);};
  if(done)return <Panel><div style={{padding:'var(--space-10) var(--space-6)',display:'flex',flexDirection:'column',gap:16,alignItems:'flex-start'}}>
    <Badge tone="success" dot>Submitted</Badge><h1>We have your application</h1>
    <p className="muted" style={{maxWidth:'52ch'}}>Reviews usually take one working day. We will email you with the result.</p>
    <div className="row"><Button variant="primary" onClick={()=>go('dashboard')}>View dashboard</Button><Button onClick={()=>{setDone(false);setStep(0);}}>Start again</Button></div></div></Panel>;
  return <div className="grid-2" style={{gridTemplateColumns:'minmax(0,2fr) minmax(240px,1fr)'}}>
    <Panel title="Verify your identity" actions={<Badge>Step {step+1} of 4</Badge>}>
      <div className="form">
        <Tabs value={STEPS[step][0]} onChange={id=>{const i=STEPS.findIndex(s=>s[0]===id);if(i<step){setTried(false);setStep(i);}}} items={STEPS.map((s,i)=>({id:s[0],label:s[1],disabled:i>step}))} />
        {step===0&&<><div className="form-2"><Input label="First name" value={f.first} onChange={set('first')} error={err('first')} /><Input label="Last name" value={f.last} onChange={set('last')} error={err('last')} /></div>
          <div className="form-2"><Input label="Date of birth" type="date" value={f.dob} onChange={set('dob')} error={err('dob')} /><Select label="Nationality" placeholder="Choose" value={f.nationality} onChange={set('nationality')} error={err('nationality')} options={['Canadian','Pakistani','British','German']} /></div></>}
        {step===1&&<><Input label="Address line" value={f.line1} onChange={set('line1')} error={err('line1')} hint="Where you live now" />
          <div className="form-2"><Input label="City" value={f.city} onChange={set('city')} error={err('city')} /><Input label="Postcode" value={f.postcode} onChange={set('postcode')} error={err('postcode')} /></div>
          <Select label="Country" placeholder="Choose a country" value={f.country} onChange={set('country')} error={err('country')} options={['Canada','Pakistan','United Kingdom','Germany']} /></>}
        {step===2&&<><div className="gl-field"><span className="gl-field__label">Document type</span><div className="row" style={{gap:24}}>
            {[['passport','Passport'],['id','National ID'],['licence','Driving licence']].map(d=><Radio key={d[0]} name="doc" value={d[0]} label={d[1]} checked={f.doc===d[0]} onChange={set('doc')} />)}</div></div>
          <Input label="Document number" value={f.number} onChange={set('number')} error={err('number')} />
          <Textarea label="Notes for the reviewer" rows={3} value={f.notes} onChange={set('notes')} hint="Optional" /></>}
        {step===3&&<><Card><ListRow title="Name" trailing={f.first+' '+f.last} /><ListRow title="Date of birth" trailing={f.dob} /><ListRow title="Address" trailing={f.line1+', '+f.city+' '+f.postcode} /><ListRow title="Country" trailing={f.country} /><ListRow title="Document" trailing={f.doc+' · '+f.number} /></Card>
          <Checkbox label="I confirm these details are correct" hint="You cannot edit them after submitting" checked={f.consent} onChange={set('consent')} /></>}
        <div className="row" style={{justifyContent:'space-between',paddingTop:8}}>
          <Button variant="ghost" disabled={step===0} onClick={()=>{setTried(false);setStep(s=>s-1);}}>Back</Button>
          {step<3?<Button variant="primary" onClick={next}>Continue</Button>:<Button variant="primary" disabled={!f.consent} onClick={()=>setConfirm(true)}>Submit application</Button>}
        </div>
      </div>
    </Panel>
    <Card title="What you need" description="Have these ready before you start.">
      <div><ListRow title="Photo ID" subtitle="Passport, national ID or licence" /><ListRow title="Current address" subtitle="As shown on a recent bill" /><ListRow title="Five minutes" subtitle="You can go back at any step" /></div>
    </Card>
    <Dialog open={confirm} title="Submit your application?" onClose={()=>setConfirm(false)} footer={<><Button onClick={()=>setConfirm(false)}>Keep editing</Button><Button variant="primary" onClick={()=>{setConfirm(false);setDone(true);toast('Application submitted','We will email you with the result.');}}>Submit</Button></>}>You will not be able to change your details after this.</Dialog>
  </div>;
}
window.KycScreen=KycScreen;
})();
