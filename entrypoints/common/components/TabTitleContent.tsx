import { useContext, useMemo } from 'react';
import styled from 'styled-components';
import { GlobalContext } from '../hooks/global';
import { getShortTitlePath } from '../utils/shortTitlePath';

const Line = styled.span`
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  font-size: inherit;

  &[data-has-path='true'] > :first-child {
    flex: 0 1 auto;
    max-width: 60%;
  }
`;

const Text = styled.span`
  display: block;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
const Path = styled(Text)`
  font-size: 12px;
  flex: 1 1 0;
  line-height: inherit;
  color: var(--nt-text-tertiary);
`;

const Separator = styled.span`
  flex: 0 0 auto;
  font-size: 12px;
  color: var(--nt-text-tertiary);
`;

/** Reuses Root's settings subscription; no per-row storage access. */
export default function TabTitleContent({ tab, displayTitle }: {
  tab: { title?: string; url?: string };
  displayTitle: string;
}) {
  const { showShortTitlePath } = useContext(GlobalContext);
  const hint = useMemo(
    () => getShortTitlePath(tab, showShortTitlePath),
    [tab.title, tab.url, showShortTitlePath],
  );
  return <Line data-has-path={!!hint}>
    <Text>{displayTitle}</Text>
    {hint && <>
      <Separator aria-hidden="true">·</Separator>
      <Path title={hint.full}>{hint.text}</Path>
    </>}
  </Line>;
}
