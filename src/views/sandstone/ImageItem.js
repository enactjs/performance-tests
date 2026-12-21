import kind from '@enact/core/kind';
import ImageItem from '@enact/sandstone/ImageItem';
import {svgGenerator} from '@enact/ui/internal/svg';

const ImageItemView = kind({
	name: 'ImageItemView',

	render: () => (
		<ImageItem id="imageItem" src={svgGenerator(600, 600, '7ed31d', 'ffffff', '600 X 600')}>
			ImageItem Caption
		</ImageItem>
	)
});

export default ImageItemView;
