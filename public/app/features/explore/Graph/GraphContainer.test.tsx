import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { EventBusSrv, getDefaultTimeRange, LoadingState } from '@grafana/data';

import { GraphContainer } from './GraphContainer';

jest.mock('./ExploreGraph', () => ({
  ExploreGraph: () => <div data-testid="explore-graph">ExploreGraph</div>,
}));

function renderContainer() {
  return render(
    <GraphContainer
      data={[]}
      eventBus={new EventBusSrv()}
      height={400}
      width={800}
      timeRange={getDefaultTimeRange()}
      timeZone="browser"
      onChangeTime={() => {}}
      splitOpenFn={() => {}}
      loadingState={LoadingState.Done}
    />
  );
}

describe('GraphContainer', () => {
  it('renders the expand button', () => {
    renderContainer();
    expect(screen.getByTestId('explore-graph-expand')).toBeInTheDocument();
  });

  it('opens the fullscreen modal when the expand button is clicked', async () => {
    const user = userEvent.setup();
    renderContainer();

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(screen.getByTestId('explore-graph-expand'));

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
  });

  it('dismisses the fullscreen modal when close is clicked', async () => {
    const user = userEvent.setup();
    renderContainer();

    await user.click(screen.getByTestId('explore-graph-expand'));
    const dialog = await screen.findByRole('dialog');

    const closeButton = within(dialog).getByRole('button', { name: /close/i });
    await user.click(closeButton);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
