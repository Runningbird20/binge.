import { act, render, screen } from '@testing-library/react';
import useCarouselCountdown from './useCarouselCountdown';

function Countdown(props) {
  const progressRef = useCarouselCountdown(props);
  return <svg ref={progressRef} data-testid="progress" />;
}

function countdown(overrides = {}) {
  let props = {
    cycleKey: 'movie:1:0',
    duration: 9000,
    paused: false,
    enabled: true,
    onAdvance: jest.fn(),
    ...overrides,
  };
  const view = render(<Countdown {...props} />);
  return {
    ...view,
    onAdvance: props.onAdvance,
    progress: () => Number(screen.getByTestId('progress').style.getPropertyValue('--carousel-progress')),
    update: (changes) => {
      props = { ...props, ...changes };
      view.rerender(<Countdown {...props} />);
    },
  };
}

function elapse(ms) {
  act(() => { jest.advanceTimersByTime(ms); });
}

beforeEach(() => jest.useFakeTimers('modern'));
afterEach(() => jest.useRealTimers());

test('fills over nine seconds and advances exactly at the shared deadline', () => {
  const view = countdown();
  expect(view.progress()).toBe(0);
  elapse(4500);
  expect(view.progress()).toBeCloseTo(0.5, 2);
  expect(view.onAdvance).not.toHaveBeenCalled();
  elapse(4499);
  expect(view.onAdvance).not.toHaveBeenCalled();
  elapse(1);
  expect(view.progress()).toBe(1);
  expect(view.onAdvance).toHaveBeenCalledTimes(1);
  expect(jest.getTimerCount()).toBe(0);
});

test('pause freezes progress and resume waits only for the remaining time', () => {
  const view = countdown();
  elapse(3000);
  view.update({ paused: true });
  const frozen = view.progress();
  expect(frozen).toBeCloseTo(1 / 3, 6);
  expect(jest.getTimerCount()).toBe(0);
  elapse(20000);
  expect(view.progress()).toBe(frozen);
  expect(view.onAdvance).not.toHaveBeenCalled();
  view.update({ paused: false });
  elapse(5999);
  expect(view.onAdvance).not.toHaveBeenCalled();
  elapse(1);
  expect(view.progress()).toBe(1);
  expect(view.onAdvance).toHaveBeenCalledTimes(1);
});

test('a new cycle token restarts the same poster from zero', () => {
  const view = countdown();
  elapse(8000);
  view.update({ cycleKey: 'movie:1:1' });
  expect(view.progress()).toBe(0);
  elapse(1000);
  expect(view.onAdvance).not.toHaveBeenCalled();
  elapse(7999);
  expect(view.onAdvance).not.toHaveBeenCalled();
  elapse(1);
  expect(view.onAdvance).toHaveBeenCalledTimes(1);
});

test('a trailer duration change resets both progress and the deadline to 35 seconds', () => {
  const view = countdown();
  elapse(8000);
  view.update({ duration: 35000 });
  expect(view.progress()).toBe(0);
  elapse(17500);
  expect(view.progress()).toBeCloseTo(0.5, 2);
  expect(view.onAdvance).not.toHaveBeenCalled();
  elapse(17499);
  expect(view.onAdvance).not.toHaveBeenCalled();
  elapse(1);
  expect(view.onAdvance).toHaveBeenCalledTimes(1);
});

test('disabling clears all work and enabling starts a fresh cycle', () => {
  const view = countdown();
  elapse(3000);
  view.update({ enabled: false });
  expect(view.progress()).toBe(0);
  expect(jest.getTimerCount()).toBe(0);
  elapse(40000);
  expect(view.onAdvance).not.toHaveBeenCalled();
  view.update({ enabled: true });
  expect(view.progress()).toBe(0);
  elapse(9000);
  expect(view.onAdvance).toHaveBeenCalledTimes(1);
});

test('unmount clears the pending deadline and animation frame', () => {
  const view = countdown();
  elapse(500);
  view.unmount();
  expect(jest.getTimerCount()).toBe(0);
  elapse(20000);
  expect(view.onAdvance).not.toHaveBeenCalled();
});

test('a callback update uses the latest handler without restarting the clock', () => {
  const view = countdown();
  elapse(8000);
  const updated = jest.fn();
  const progress = view.progress();
  view.update({ onAdvance: updated });
  expect(view.progress()).toBe(progress);
  elapse(1000);
  expect(view.onAdvance).not.toHaveBeenCalled();
  expect(updated).toHaveBeenCalledTimes(1);
});

test('a completed cycle does not advance twice after pause and resume', () => {
  const view = countdown();
  elapse(9000);
  view.update({ paused: true });
  view.update({ paused: false });
  elapse(9000);
  expect(view.progress()).toBe(1);
  expect(view.onAdvance).toHaveBeenCalledTimes(1);
  expect(jest.getTimerCount()).toBe(0);
});
