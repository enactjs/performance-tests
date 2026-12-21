import kind from '@enact/core/kind';
import Card from '@enact/limestone/Card';
import {svgGenerator} from '@enact/ui/internal/svg';

const imageSize = {height: 300, width: 300};

const CardView = kind({
	name: 'CardView',

	render: () => (
		<Card
			id="card"
			src={svgGenerator(600, 600, '7ed31d', 'ffffff', '600 X 600')}
			imageIconSrc={svgGenerator(64, 64, '7ed31d', 'ffffff', '64 X 64')}
			primaryBadgeSrc={svgGenerator(48, 48, '7ed31d', 'ffffff', '48 X 48')}
			secondaryBadgeSrc={svgGenerator(48, 48, '7ed31d', 'ffffff', '48 X 48')}
			icon="list"
			label="A secondary caption"
			secondaryLabel="A ternary caption"
			orientation="vertical"
			imageSize={imageSize}
			captionOverlayOnFocus
			splitCaption
			hasContainer
			roundedImage
			showProgressBar
			progress={0.4}
			selected
		>
			The primary caption
		</Card>
	)
});

export default CardView;
