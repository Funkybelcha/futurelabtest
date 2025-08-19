<?php
// This file is generated. Do not modify it manually.
return array(
	'awanui-collection-center' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/awanui-collection-center',
		'version' => '0.1.0',
		'title' => 'Awanui Collection Center',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'attributes' => array(
			'collectionCenter' => array(
				'type' => 'string'
			),
			'collectionCenterName' => array(
				'type' => 'string'
			),
			'collectionCenterAddress' => array(
				'type' => 'string'
			),
			'collectionCenterRegion' => array(
				'type' => 'string'
			),
			'collectionCenterCity' => array(
				'type' => 'string'
			),
			'collectionCenterPostCode' => array(
				'type' => 'string'
			),
			'openingHours' => array(
				'type' => 'array',
				'items' => array(
					'type' => 'string'
				),
				'default' => array(
					
				)
			),
			'paymentFacilities' => array(
				'type' => 'string'
			),
			'testType' => array(
				'type' => 'array',
				'items' => array(
					'type' => 'string'
				),
				'default' => array(
					
				)
			),
			'accessibility' => array(
				'type' => 'array',
				'items' => array(
					'type' => 'string'
				),
				'default' => array(
					
				)
			),
			'latitude' => array(
				'type' => 'string'
			),
			'longitude' => array(
				'type' => 'string'
			)
		),
		'textdomain' => 'awanui-collection-center',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
