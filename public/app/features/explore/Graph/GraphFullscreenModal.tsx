import { css } from '@emotion/css';
import { useMeasure } from 'react-use';

import {
  type AbsoluteTimeRange,
  type DataFrame,
  type EventBus,
  type GrafanaTheme2,
  type LoadingState,
  type SplitOpen,
  type ThresholdsConfig,
  type TimeRange,
  type TimeZone,
} from '@grafana/data';
import { t } from '@grafana/i18n';
import { type GraphThresholdsStyleConfig, Modal, useStyles2 } from '@grafana/ui';
import { type ExploreGraphStyle } from 'app/types/explore';

import { ExploreGraph } from './ExploreGraph';
import { ExploreGraphLabel } from './ExploreGraphLabel';

interface Props {
  isOpen: boolean;
  onDismiss: () => void;
  data: DataFrame[];
  annotations?: DataFrame[];
  eventBus: EventBus;
  timeRange: TimeRange;
  timeZone: TimeZone;
  onChangeTime: (absoluteRange: AbsoluteTimeRange) => void;
  splitOpenFn: SplitOpen;
  loadingState: LoadingState;
  thresholdsConfig?: ThresholdsConfig;
  thresholdsStyle?: GraphThresholdsStyleConfig;
  queriesChangedIndexAtRun?: number;
  graphStyle: ExploreGraphStyle;
  onGraphStyleChange: (style: ExploreGraphStyle) => void;
}

export function GraphFullscreenModal({
  isOpen,
  onDismiss,
  graphStyle,
  onGraphStyleChange,
  data,
  annotations,
  eventBus,
  timeRange,
  timeZone,
  onChangeTime,
  splitOpenFn,
  loadingState,
  thresholdsConfig,
  thresholdsStyle,
  queriesChangedIndexAtRun,
}: Props) {
  const styles = useStyles2(getStyles);
  const [measureRef, { width, height }] = useMeasure<HTMLDivElement>();
  const titleLabel = t('graph.container.title', 'Graph');

  const title = (
    <div className={styles.titleRow}>
      <h2 className={styles.titleText}>{titleLabel}</h2>
      <ExploreGraphLabel graphStyle={graphStyle} onChangeGraphStyle={onGraphStyleChange} />
    </div>
  );

  return (
    <Modal
      title={title}
      ariaLabel={titleLabel}
      isOpen={isOpen}
      onDismiss={onDismiss}
      className={styles.modal}
      contentClassName={styles.modalContent}
    >
      <div className={styles.graphWrapper} ref={measureRef}>
        {width > 0 && height > 0 && (
          <ExploreGraph
            graphStyle={graphStyle}
            data={data}
            width={width}
            height={height}
            timeRange={timeRange}
            onChangeTime={onChangeTime}
            timeZone={timeZone}
            annotations={annotations}
            splitOpenFn={splitOpenFn}
            loadingState={loadingState}
            thresholdsConfig={thresholdsConfig}
            thresholdsStyle={thresholdsStyle}
            eventBus={eventBus}
            queriesChangedIndexAtRun={queriesChangedIndexAtRun}
          />
        )}
      </div>
    </Modal>
  );
}

const getStyles = (theme: GrafanaTheme2) => ({
  modal: css({
    width: '90vw',
    height: '90vh',
    maxWidth: '90vw',
    maxHeight: '90vh',
  }),
  modalContent: css({
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    minHeight: 0,
    overflow: 'hidden',
  }),
  titleRow: css({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    padding: theme.spacing(2, 2, 2, 3),
    flex: 1,
  }),
  titleText: css({
    margin: 0,
    fontSize: theme.typography.h4.fontSize,
    fontWeight: theme.typography.h4.fontWeight,
  }),
  graphWrapper: css({
    flex: 1,
    minHeight: 0,
    display: 'flex',
  }),
});
