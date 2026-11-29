(function(){
const {Panel,Card,Button,Badge,Input,Select,Textarea,Checkbox,Table,Section}=window.GL;
function HomeScreen({go,toast}){
  const [sent,setSent]=React.useState(false);
  return <>
    <Panel>
      <div style={{padding:'var(--space-10) var(--space-6)',display:'flex',flexDirection:'column',gap:'var(--space-5)',alignItems:'flex-start',maxWidth:720}}>
        <Badge tone="primary">Design system</Badge>
        <h1 style={{font:'var(--type-display)',letterSpacing:'var(--tracking-display)'}}>One hue in, a whole interface out</h1>
        <p style={{font:'var(--type-body)',fontSize:'var(--text-lg)',color:'var(--text-secondary)'}}>Glass derives every colour, surface and state from a single brand hue. Open the Prism control in the bottom-left corner to change it.</p>
        <div className="row"><Button variant="primary" size="lg" onClick={()=>go('dashboard')}>Open dashboard</Button><Button size="lg" onClick={()=>go('verify')}>Start verification</Button></div>
      </div>
    </Panel>
    <div className="grid-3">
      <Card interactive title="Dashboard" description="Stats, a filterable table, an activity list and settings." footer={<Badge>Tabs, table, dialog</Badge>} onClick={()=>go('dashboard')} />
      <Card interactive title="Verification form" description="A four-step KYC flow with validation and a review step." footer={<Badge>Inputs, radios, select</Badge>} onClick={()=>go('verify')} />
      <Card interactive title="Library" description="Tokens and every component in every state." footer={<Badge>Reference</Badge>} onClick={()=>go('library')} />
    </div>
    <div className="grid-2">
      <Panel title="Get in touch">
        <form className="form" onSubmit={e=>{e.preventDefault();setSent(true);toast('Message sent','We reply within two working days.');}}>
          <div className="form-2"><Input label="Name" required placeholder="Your name" /><Input label="Email" type="email" required placeholder="name@example.com" /></div>
          <Select label="Topic" placeholder="Choose a topic" options={['Sales','Support','Partnerships']} />
          <Textarea label="Message" rows={3} placeholder="How can we help?" />
          <Checkbox label="Send me a copy" />
          <div className="row"><Button variant="primary" type="submit">Send message</Button>{sent&&<Badge tone="success" dot>Sent</Badge>}</div>
        </form>
      </Panel>
      <Section title="Modes" description="Three designed modes. System follows the operating system between light and dark." style={{paddingTop:0}}>
        <Table columns={[{key:'mode',label:'Mode'},{key:'ground',label:'Ground'},{key:'text',label:'Text'},{key:'veil',label:'Panel veil',align:'right'}]} rows={[{id:1,mode:'Light',ground:'Near-white',text:'Ink',veil:'0.50'},{id:2,mode:'Dark',ground:'L 0.16',text:'Near-white',veil:'0.40'},{id:3,mode:'Hybrid',ground:'L 0.40',text:'Near-white',veil:'0.42'}]} />
      </Section>
    </div>
  </>;
}
window.HomeScreen=HomeScreen;
})();
