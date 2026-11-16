import type { Copy } from '../../content';
import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
const cx = (...values: Array<string | false | undefined>) => values.filter(Boolean).join(' ');
export function RoleIllustration({ id, copy }: { id: string; copy: Copy;}) {
  const a = copy.artwork;
  const isBosch = id === 'bosch', isBackend = id === 'backend'; const values = isBosch ? ['SharePoint', 'Dataflow Gen2', 'Lakehouse'] : isBackend ? [a.roleSpeech, a.roleService, 'Elasticsearch'] : [a.roleCatalog, 'Kafka', 'MongoDB + MinIO'];
  return <div className={cx('role-art', isBosch && 'role-bosch', isBackend && 'role-backend')} role="img" aria-label={a.roleDescription + ' ' + values.join(', ')}><div className="role-art-title">{isBosch ? a.roleBosch : isBackend ? a.roleBackend : a.roleData}</div><div className="role-art-nodes">{values.map((v, i) => <Fragment key={v}><div><span>0{i + 1}</span><strong>{v}</strong></div>{i < values.length - 1 && <ArrowRight size={22} />}</Fragment>)}</div><span className="role-art-foot">{a.roleCaption}</span></div>;
}
