import type { ReactNode } from 'react';

export function Page({ group, title, description, children }: { group: string; title: string; description: string; children: ReactNode }) {
  return (
    <article className="guide-article">
      <div className="breadcrumbs">Documentation <span>/</span> {group}</div>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
      {children}
    </article>
  );
}
