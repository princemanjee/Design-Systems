(function(){
const {Panel,Card,Button,Badge,Tabs,Table,ListRow,Switch,Slider,Dialog,Tooltip,SegmentedControl}=window.GL;
const TONE={Verified:'success',Pending:'warning',Rejected:'danger'};
const SEED=[
  {id:'A-1042',name:'Amina Yusuf',country:'Pakistan',submitted:'12 May',status:'Pending',risk:'Low'},
  {id:'A-1041',name:'Daniel Okafor',country:'Canada',submitted:'12 May',status:'Verified',risk:'Low'},
  {id:'A-1040',name:'Priya Raman',country:'United Kingdom',submitted:'11 May',status:'Pending',risk:'Medium'},
  {id:'A-1039',name:'Lukas Meyer',country:'Germany',submitted:'10 May',status:'Rejected',risk:'High'},
  {id:'A-1038',name:'Sara Haddad',country:'Canada',submitted:'9 May',status:'Verified',risk:'Low'}
];
function DashboardScreen({toast}){
  const [rows,setRows]=React.useState(SEED);
  const [tab,setTab]=React.useState('all');
  const [open,setOpen]=React.useState(null);
  const [range,setRange]=React.useState('30 days');
  const shown=rows.filter(r=>tab==='all'||r.status.toLowerCase()===tab);
  const count=s=>rows.filter(r=>r.status===s).length;
  const decide=status=>{setRows(rs=>rs.map(r=>r.id===open.id?{...r,status}:r));toast(status==='Verified'?'Application approved':'Application rejected',open.name+' · '+open.id,status==='Verified'?'success':'danger');setOpen(null);};
  return <>
    <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',gap:16,flexWrap:'wrap'}}>
      <div><h1>Applications</h1><p className="muted">Identity checks submitted through the verification form.</p></div>
      <SegmentedControl aria-label="Range" options={['7 days','30 days','Year']} value={range} onChange={setRange} />
    </div>
    <div className="grid-4">
      <Card><span className="muted">Total</span><span className="stat">{rows.length}</span></Card>
      <Card><span className="muted">Pending</span><span className="stat">{count('Pending')}</span></Card>
      <Card><span className="muted">Verified</span><span className="stat">{count('Verified')}</span></Card>
      <Card><span className="muted">Rejected</span><span className="stat">{count('Rejected')}</span></Card>
    </div>
    <div className="grid-2" style={{gridTemplateColumns:'minmax(0,2fr) minmax(260px,1fr)'}}>
      <Panel title="Queue" actions={<Tooltip label="Download as CSV"><Button size="sm" onClick={()=>toast('Export started','The file will download shortly.','primary')}>Export</Button></Tooltip>}>
        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          <Tabs value={tab} onChange={setTab} items={[{id:'all',label:'All'},{id:'pending',label:'Pending'},{id:'verified',label:'Verified'},{id:'rejected',label:'Rejected'}]} />
          <Table selectedKey={open&&open.id} onRowClick={setOpen} columns={[{key:'id',label:'ID'},{key:'name',label:'Applicant'},{key:'country',label:'Country'},{key:'submitted',label:'Submitted'},{key:'status',label:'Status',render:r=><Badge tone={TONE[r.status]} dot>{r.status}</Badge>}]} rows={shown} />
          {shown.length===0&&<p className="muted">Nothing in this view.</p>}
        </div>
      </Panel>
      <div style={{display:'flex',flexDirection:'column',gap:'var(--space-6)'}}>
        <Panel title="Activity" flush>
          <div style={{padding:8}}>
            <ListRow title="A-1041 approved" subtitle="Daniel Okafor" trailing="2h" />
            <ListRow title="A-1042 submitted" subtitle="Amina Yusuf" trailing="3h" />
            <ListRow title="A-1039 rejected" subtitle="Lukas Meyer" trailing="2d" />
          </div>
        </Panel>
        <Panel title="Review settings">
          <div className="form">
            <Switch label="Auto-approve low risk" hint="Applies to new submissions" />
            <Switch label="Email me on new submissions" defaultChecked />
            <label className="gl-field"><span className="gl-field__label">Daily review limit</span><Slider min={0} max={100} defaultValue={60} aria-label="Daily review limit" /></label>
          </div>
        </Panel>
      </div>
    </div>
    <Dialog open={!!open} title={open?open.name:''} onClose={()=>setOpen(null)} footer={<><Button onClick={()=>setOpen(null)}>Close</Button><Button variant="danger" onClick={()=>decide('Rejected')}>Reject</Button><Button variant="primary" onClick={()=>decide('Verified')}>Approve</Button></>}>
      {open&&<div><ListRow title="Application" trailing={open.id} /><ListRow title="Country" trailing={open.country} /><ListRow title="Risk" trailing={open.risk} /><ListRow title="Status" trailing={<Badge tone={TONE[open.status]} dot>{open.status}</Badge>} /></div>}
    </Dialog>
  </>;
}
window.DashboardScreen=DashboardScreen;
})();
