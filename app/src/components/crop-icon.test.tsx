import { render, screen } from '@testing-library/react-native';

import { CropIcon } from './crop-icon';

describe('CropIcon sizing', () => {
  it.each(['lychee', 'physalis'])('renders %s 50% larger', async (itemId) => {
    await render(<CropIcon itemId={itemId} fallbackEmoji="🍊" size={20} />);

    expect(screen.getByTestId(`crop-icon-${itemId}`).props.style).toEqual({ width: 30, height: 30 });
  });

  it('keeps other icons at their requested size', async () => {
    await render(<CropIcon itemId="papaya" fallbackEmoji="🟠" size={20} />);

    expect(screen.getByTestId('crop-icon-papaya').props.style).toEqual({ width: 20, height: 20 });
  });
});
