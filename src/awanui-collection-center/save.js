/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps } from '@wordpress/block-editor';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {Element} Element to render.
 */
export default function save( { attributes } ) {
	return (
		<div { ...useBlockProps.save() }>
			{ attributes.collectionCenterName ? (
				<div className="collection-center-container">
					<div className="map-column">
						<div className="map-container">
							<iframe
								src={ `https://maps.google.com/maps?q=${ attributes.latitude },${ attributes.longitude }&hl=es;z=14&amp;output=embed` }
								width="100%"
								height="450"
								style={ { border: 0 } }
								allowFullScreen=""
								loading="lazy"
							></iframe>
							<div className="map-link">
								<a href={ `http://maps.google.com/maps?q=${ attributes.latitude },${ attributes.longitude }` } target="_blank" rel="noopener noreferrer"> View on Google Maps
								</a>
							</div>
						</div>
					</div>
					<div className="info-column">
						<h1><strong>{ attributes.collectionCenterName }</strong></h1>
						<h2>Address</h2>
						<p>
							{ attributes.collectionCenterAddress }, { attributes.collectionCenterCity }, { attributes.collectionCenterRegion }, { attributes.collectionCenterPostCode }
						</p>
						<h2>Opening Hours</h2>
						{ attributes.openingHours && attributes.openingHours.map( ( line, index ) => (
							<p key={ index }>{ line }</p>
						) ) }
						<h2>Payment Facilities</h2>
						<p>{ attributes.paymentFacilities }</p>
						<h2>Test Types</h2>
						{ attributes.testType && attributes.testType.map( ( line, index ) => (
							<p key={ index }>{ line }</p>
						) ) }
						<h2>Accessibility</h2>
						{ attributes.accessibility && attributes.accessibility.map( ( line, index ) => (
							<p key={ index }>{ line }</p>
						) ) }
					</div>
				</div>
			) : (
				<p>No Centre Selected</p>
			) }
		</div>
	);
}
