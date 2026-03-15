import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import GameCanvas from '../src/components/GameCanvas.vue';
import { createPinia, setActivePinia } from 'pinia';
import { useGameStore } from '../src/stores/gameStore';

describe('GameCanvas Component', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('renders canvas element', () => {
    const wrapper = mount(GameCanvas);

    expect(wrapper.find('.game-canvas').exists()).toBe(true);
  });

  it('displays game status bar', () => {
    const wrapper = mount(GameCanvas);

    expect(wrapper.find('.game-status-bar').exists()).toBe(true);
    expect(wrapper.find('.status-label').exists()).toBe(true);
  });

  it('shows game over overlay when status is gameover', async () => {
    const store = useGameStore();
    store.status = 'gameover';

    const wrapper = mount(GameCanvas);

    expect(wrapper.find('.game-over-overlay').exists()).toBe(true);
    expect(wrapper.find('.game-over-title').text()).toBe('游戏结束');
  });

  it('shows pause overlay when status is paused', () => {
    const store = useGameStore();
    store.status = 'paused';

    const wrapper = mount(GameCanvas);

    expect(wrapper.find('.pause-overlay').exists()).toBe(true);
    expect(wrapper.find('.pause-title').text()).toBe('游戏暂停');
  });

  it('restarts game when restart button clicked', async () => {
    const store = useGameStore();
    store.status = 'gameover';

    const wrapper = mount(GameCanvas);

    await wrapper.find('.restart-btn').trigger('click');

    expect(store.status).toBe('playing');
  });

  it('quits game when quit button clicked', async () => {
    const store = useGameStore();
    store.status = 'gameover';

    const wrapper = mount(GameCanvas);

    await wrapper.find('.quit-btn').trigger('click');

    expect(store.status).toBe('idle');
  });
});
