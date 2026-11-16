import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
const cx = (...values: Array<string | false | undefined>) => values.filter(Boolean).join(' ');
export function RoleIllustration({ id }: { id: string;}) {
  const isBosch = id === 'bosch', isBackend = id === 'backend'; const values = isBosch ? ['SharePoint', 'Dataflow Gen2', 'Lakehouse'] : isBackend ? ['Speech', 'NestJS service', 'Elasticsearch'] : ['Catalog URL', 'Kafka', 'MongoDB + MinIO'];
  return <div className={cx('role-art', isBosch && 'role-bosch', isBackend && 'role-backend')} role="img" aria-label={'Concept illustration of ' + values.join(', ')}><div className="role-art-title">{isBosch ? 'DATA ENGINEERING & QUALITY' : isBackend ? 'VOICE SEARCH SERVICE' : 'STREAMING DATA'}</div><div className="role-art-nodes">{values.map((v, i) => <Fragment key={v}><div><span>0{i + 1}</span><strong>{v}</strong></div>{i < values.length - 1 && <ArrowRight size={22} />}</Fragment>)}</div><span className="role-art-foot">CONCEPT ILLUSTRATION</span></div>;
}
