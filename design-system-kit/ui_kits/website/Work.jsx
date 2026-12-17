const { Section, Container, Tabs, Card, Stat, Badge, Text, Eyebrow, Button } = window.ChaparralCreativeDesignSystem_f508d7;

const CASES = [
  { sector: 'Local government', title: 'Case study placeholder', text: 'Add a real project summary before publishing.', stat: ['XX', 'Real result goes here'] },
  { sector: 'Nonprofit', title: 'Case study placeholder', text: 'Add a real project summary before publishing.', stat: ['XX', 'Real result goes here'] },
  { sector: 'Service business', title: 'Case study placeholder', text: 'Add a real project summary before publishing.', stat: ['XX', 'Real result goes here'] },
  { sector: 'Local government', title: 'Case study placeholder', text: 'Add a real project summary before publishing.', stat: ['XX', 'Real result goes here'] },
  { sector: 'Nonprofit', title: 'Case study placeholder', text: 'Add a real project summary before publishing.', stat: ['XX', 'Real result goes here'] },
  { sector: 'Service business', title: 'Case study placeholder', text: 'Add a real project summary before publishing.', stat: ['XX', 'Real result goes here'] },
];

function Work({ go }) {
  const [sector, setSector] = React.useState('All');
  const shown = sector === 'All' ? CASES : CASES.filter((c) => c.sector === sector);
  return (
    <main>
      <Section style={{ paddingBottom: 'var(--cc-space-8)' }}>
        <Container>
          <Eyebrow>Selected work</Eyebrow>
          <Text variant="title" as="h1" style={{ margin: '14px 0 16px' }}>Results, with the numbers attached</Text>
          <Text variant="body-lg" style={{ margin: '0 0 32px', maxWidth: '60ch' }}>Six engagements across Texas. Every figure below comes from the client's own analytics.</Text>
          <Tabs tabs={['All', 'Local government', 'Nonprofit', 'Service business']} value={sector} onChange={setSector} />
        </Container>
      </Section>
      <Section style={{ paddingTop: 'var(--cc-space-10)' }}>
        <Container>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--cc-space-6)' }}>
            {shown.map((c) => (
              <Card key={c.title} media title={c.title} text={c.text} interactive onClick={() => go('service')} style={{ cursor: 'pointer' }}
                footer={<Stat value={c.stat[0]} label={c.stat[1]} />}>
                <Badge tone="accent" style={{ alignSelf: 'flex-start' }}>{c.sector}</Badge>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
      <Section tone="subtle" style={{ textAlign: 'center' }}>
        <Container width={620}>
          <Text variant="subtitle" as="h2" style={{ margin: '0 0 24px' }}>Want the same read on your site?</Text>
          <Button variant="ink" size="lg" onClick={() => go('contact')}>Book a free consultation</Button>
        </Container>
      </Section>
    </main>
  );
}
window.Work = Work;
