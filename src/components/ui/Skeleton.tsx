// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import React, { memo } from '../../lib/teact/teact';

import buildClassName from '../../util/buildClassName';

import styles from './Skeleton.module.scss';

interface OwnProps {
  className?: string;
  style?: string;
}

function Skeleton({ className, style }: OwnProps) {
  return <div className={buildClassName(styles.skeleton, className)} style={style} />;
}

export default memo(Skeleton);
