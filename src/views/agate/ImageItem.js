import ImageItem from '@enact/agate/ImageItem';
import kind from '@enact/core/kind';
import {svgGenerator} from '@enact/ui/internal/svg';
import ri from '@enact/ui/resolution';

const ImageItemView = kind({
	name: 'ImageItemView',

	render: () => (
		<ImageItem
			id="imageItem"
			src={svgGenerator(600, 600, '7ed31d', 'ffffff', '600 X 600')}
			style={{width: ri.scaleToRem(600), height: ri.scaleToRem(600)}}
		>
			Image Item caption
		</ImageItem>
	)
});

export default ImageItemView;
