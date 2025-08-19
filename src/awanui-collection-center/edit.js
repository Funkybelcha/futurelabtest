/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps } from '@wordpress/block-editor';
import { SelectControl } from '@wordpress/components';
import { useState, useEffect } from '@wordpress/element';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const [ collectionCentres, setCollectionCentres ] = useState( [] );
	const [ isLoading, setIsLoading ] = useState( true );

	useEffect( () => {
		async function fetchCollectionCentres() {
			try {
				const response = await fetch(
					'https://loc.aphg.co.nz/wp-json/labtests/v1/collection-centres/?website=labtests'
				);
				if ( ! response.ok ) {
					throw new Error( `HTTP error! status: ${ response.status }` );
				}
				const data = await response.json();
				const availableCentres = data.map_data;
				const options = availableCentres.map( ( centre ) => ( {
					label: centre.name,
					value: centre.id.toString(),
					address: centre.address,
					region: centre.region,
					city: centre.city,
					post_code: centre.post_code,
					opening_hours: centre.opening_hours,
					payment_facilities: centre.payment_facilities,
					test_type: centre.test_type,
					accessibility: centre.accessibility,
					latitude: centre.latitude,
					longitude: centre.longitude,
				} ) );
				setCollectionCentres( [ { label: 'Select a Centre', value: '' }, ...options ] );
			} catch ( e ) {
				// eslint-disable-next-line no-console
				console.error( e );
			} finally {
				setIsLoading( false );
			}
		}

		fetchCollectionCentres();
	}, [] );

	const blockProps = useBlockProps();

	if ( isLoading ) {
		return <p { ...blockProps }>Loading collection centres...</p>;
	}

	return (
		<div { ...blockProps }>
			<SelectControl
				label={ __( 'Collection Centre', 'awanui-collection-center' ) }
				value={ attributes.collectionCenter }
				onChange={ ( val ) => {
					const selectedCentre = collectionCentres.find( ( centre ) => centre.value === val );
					setAttributes( { 
						collectionCenter: val, 
						collectionCenterName: selectedCentre ? selectedCentre.label : '',
						collectionCenterAddress: selectedCentre ? selectedCentre.address : '',
						collectionCenterRegion: selectedCentre ? selectedCentre.region : '',
						collectionCenterCity: selectedCentre ? selectedCentre.city : '',
						collectionCenterPostCode: selectedCentre ? selectedCentre.post_code : '',
						openingHours: selectedCentre ? selectedCentre.opening_hours : [],
						paymentFacilities: selectedCentre ? selectedCentre.payment_facilities : '',
						testType: selectedCentre ? selectedCentre.test_type : [],
						accessibility: selectedCentre ? selectedCentre.accessibility : [],
						latitude: selectedCentre ? selectedCentre.latitude : '',
						longitude: selectedCentre ? selectedCentre.longitude : '',
					} );
				} }
				options={ collectionCentres }
			/>
			{ attributes.collectionCenterName && (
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
						<strong>{ attributes.collectionCenterName }</strong>
						<h1>Address</h1>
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
			) }
		</div>
	);
}
