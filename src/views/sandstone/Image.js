import kind from '@enact/core/kind';
import Image from '@enact/sandstone/Image';
import {svgGenerator} from '@enact/ui/internal/svg';

const ImageView = kind({
	name: 'ImageView',

	render: () => (
		<>
			<p>Image</p>
			<Image id="image" src={svgGenerator(600, 600, '7ed31d', 'ffffff', '600 X 600')} />
		</>
	)
});

export default ImageView;
