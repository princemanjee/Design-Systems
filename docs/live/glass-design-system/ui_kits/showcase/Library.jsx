(function(){
const G=window.GL;
const {Panel,Section,Card,Button,Badge,Input,Textarea,Select,Checkbox,Radio,Switch,Slider,SegmentedControl,Tabs,ListRow,Table,Tooltip,Toast,Dialog,NavBar}=G;
const Sw=({v,label})=><div className="sw"><i style={{background:'var(--'+v+')'}}></i><span>{label}</span></div>;
const COLORS=[['bg','Background'],['surface-1','Surface 1'],['surface-2','Surface 2'],['surface-3','Surface 3'],['border-strong','Border'],['primary','Primary'],['primary-strong','Primary strong'],['primary-soft','Primary soft'],['accent','Accent'],['success','Success'],['warning','Warning'],['danger','Danger']];
function LibraryScreen(){
  const [dlg,setDlg]=React.useState(false);
  return <Panel title="Library">
    <Section title="Colour" description="All roles are OKLCH and derive from the brand hue." style={{paddingTop:0}}>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(110px,1fr))',gap:12}}>{COLORS.map(c=><Sw key={c[0]} v={c[0]} label={c[1]} />)}</div>
    </Section>
    <Section title="Type" description="Humanist sans, ratio 1.25, display weight 600.">
      <div style={{display:'flex',flexDirection:'column',gap:8}}>
        <span style={{font:'var(--type-display)'}}>Display</span><span style={{font:'var(--type-h1)'}}>Heading one</span><span style={{font:'var(--type-h2)'}}>Heading two</span><span style={{font:'var(--type-h3)'}}>Heading three</span>
        <span style={{font:'var(--type-body)'}}>Body text at 1rem with 1.5 leading.</span><span style={{font:'var(--type-caption)',color:'var(--text-muted)'}}>Caption text</span>
      </div>
    </Section>
    <Section title="Buttons">
      <div className="row"><Button variant="primary">Primary</Button><Button>Secondary</Button><Button variant="ghost">Ghost</Button><Button variant="danger">Danger</Button><Button selected>Selected</Button><Button disabled>Disabled</Button><Button variant="primary" size="sm">Small</Button><Button variant="primary" size="lg">Large</Button></div>
    </Section>
    <Section title="Form controls">
      <div className="form-2"><Input label="Text input" placeholder="Placeholder" hint="Helper text" /><Input label="With error" defaultValue="12" error="Enter a valid postcode" /><Select label="Select" placeholder="Choose" options={['One','Two','Three']} /><Input label="Disabled" disabled defaultValue="Not editable" /></div>
      <Textarea label="Textarea" rows={2} placeholder="Longer text" />
      <div className="row" style={{gap:24}}><Checkbox label="Checkbox" defaultChecked /><Checkbox label="Mixed" indeterminate /><Radio name="lib" label="Radio A" defaultChecked /><Radio name="lib" label="Radio B" /><Switch label="Switch" defaultChecked /><Switch label="Disabled" disabled /></div>
      <div className="row" style={{gap:24}}><SegmentedControl aria-label="Example" options={['Day','Week','Month']} defaultValue="Week" /><div style={{flex:1,minWidth:200}}><Slider defaultValue={35} aria-label="Example slider" /></div></div>
    </Section>
    <Section title="Navigation">
      <NavBar brand="Glass" links={[{label:'Active',active:true},{label:'Link'},{label:'Disabled',disabled:true}]} actions={<Button size="sm">Action</Button>} />
      <Tabs items={[{id:'1',label:'First',content:<p className="muted">First panel.</p>},{id:'2',label:'Second',content:<p className="muted">Second panel.</p>},{id:'3',label:'Disabled',disabled:true}]} />
    </Section>
    <Section title="Surfaces">
      <div className="grid-3"><Card title="Card" description="Static content." /><Card interactive title="Interactive card" description="Hover and press." /><Card interactive selected title="Selected card" description="Ringed in primary." /></div>
      <Card><ListRow title="List row" subtitle="Subtitle" trailing={<Badge tone="success" dot>Verified</Badge>} onClick={()=>{}} /><ListRow title="Selected row" selected onClick={()=>{}} trailing="Today" /><ListRow title="Disabled row" disabled /></Card>
      <Table columns={[{key:'a',label:'Name'},{key:'b',label:'Status',render:r=><Badge tone={r.t}>{r.b}</Badge>},{key:'c',label:'Amount',align:'right'}]} rows={[{id:1,a:'Invoice 1042',b:'Paid',t:'success',c:'$240.00'},{id:2,a:'Invoice 1043',b:'Pending',t:'warning',c:'$1,120.00'},{id:3,a:'Invoice 1044',b:'Failed',t:'danger',c:'$86.00'}]} selectedKey={2} onRowClick={()=>{}} />
    </Section>
    <Section title="Feedback">
      <div className="row"><Badge>Neutral</Badge><Badge tone="primary">Primary</Badge><Badge tone="accent">Accent</Badge><Badge tone="success" dot>Success</Badge><Badge tone="warning" dot>Warning</Badge><Badge tone="danger" dot>Danger</Badge><Badge tone="solid">12</Badge><Tooltip label="Tooltip text"><Button size="sm">Hover for tooltip</Button></Tooltip><Button size="sm" onClick={()=>setDlg(true)}>Open dialog</Button></div>
      <div className="row" style={{alignItems:'flex-start'}}><Toast tone="success" title="Details saved" onClose={()=>{}}>We will email you when the review is done.</Toast><Toast tone="warning" title="Session ends in 2 minutes" /><Toast tone="danger" title="Upload failed">The file is larger than 10 MB.</Toast></div>
    </Section>
    <Dialog open={dlg} title="Dialog" onClose={()=>setDlg(false)} footer={<><Button onClick={()=>setDlg(false)}>Cancel</Button><Button variant="primary" onClick={()=>setDlg(false)}>Confirm</Button></>}>Escape, the close button or a click on the scrim dismisses it.</Dialog>
  </Panel>;
}
window.LibraryScreen=LibraryScreen;
})();
