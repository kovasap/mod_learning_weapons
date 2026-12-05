var LearningWeapons = LearningWeapons || {};

LearningWeapons.HireAfterWeaponIcons = [
	'rf_light_armor.png',
	'rf_medium_armor.png',
	'rf_heavy_armor.png',
	'rf_power.png',
	'rf_ranged.png',
	'rf_shield.png',
	'rf_swift.png'
];

LearningWeapons.rowHasAfterWeaponGroup = function (_row)
{
	var found = false;
	_row.find('img').each(function ()
	{
		var src = this.getAttribute('src') || '';
		for (var i = 0; i < LearningWeapons.HireAfterWeaponIcons.length; ++i)
		{
			if (src.indexOf(LearningWeapons.HireAfterWeaponIcons[i]) !== -1)
			{
				found = true;
				return false;
			}
		}
	});
	return found;
};

LearningWeapons.insertHireWeaponNoteRow = function (_perkGroupsContainer)
{
	if (_perkGroupsContainer === null || _perkGroupsContainer === undefined || _perkGroupsContainer.length === 0)
	{
		return;
	}

	// Clean up any previously injected note row before inserting into the
	// freshly built perk group rows.
	_perkGroupsContainer.find('.lw-hire-weapon-note-row').each(function ()
	{
		var row = $(this);
		if (row.data('lwCreatedRow') === true)
		{
			row.remove();
		}
		else
		{
			row.removeClass('lw-hire-weapon-note-row');
			row.find('.lw-hire-weapon-note').remove();
		}
	});

	var contentContainer = _perkGroupsContainer.find('.generic-perkgroups-content-container:first');
	if (contentContainer.length === 0)
	{
		contentContainer = _perkGroupsContainer.find('.generic-perkgroups-module:first');
	}
	if (contentContainer.length === 0)
	{
		contentContainer = _perkGroupsContainer;
	}

	var noteText = 'Weapon perk groups are unlocked in combat (hover a brother\'s Experience bar to track progress).';
	var noteElem = $('<div class="lw-hire-weapon-note text-font-very-small font-color-description"/>').text(noteText);

	var rows = contentContainer.children('.perks-row');
	if (rows.length === 0)
	{
		rows = contentContainer.find('.perks-row');
	}

	// Find the first Armor or Fighting Style row (which follows the Weapon
	// category in Reforged's perk group ordering) so the note sits right where
	// the Weapon perk group row belongs.
	var insertBeforeRow = null;
	for (var j = 1; j < rows.length; ++j)
	{
		if (LearningWeapons.rowHasAfterWeaponGroup(rows.eq(j)))
		{
			insertBeforeRow = rows.eq(j);
			break;
		}
	}

	if (insertBeforeRow !== null)
	{
		var prevRow = insertBeforeRow.prev('.perks-row');
		if (prevRow.length > 0 && prevRow.find('.dpf-l-perk-container, img').length === 0)
		{
			prevRow.addClass('lw-hire-weapon-note-row').append(noteElem);
			return;
		}

		$('<div class="perks-row lw-hire-weapon-note-row"/>')
			.data('lwCreatedRow', true)
			.append(noteElem)
			.insertBefore(insertBeforeRow);
		return;
	}

	// Fallback: reuse an empty middle row if present, or insert at the midpoint.
	if (rows.length >= 3)
	{
		for (var i = 1; i < rows.length - 1; ++i)
		{
			var candidate = rows.eq(i);
			if (candidate.find('.dpf-l-perk-container, img').length === 0)
			{
				candidate.addClass('lw-hire-weapon-note-row').append(noteElem);
				return;
			}
		}
	}

	var noteRow = $('<div class="perks-row lw-hire-weapon-note-row"/>')
		.data('lwCreatedRow', true)
		.append(noteElem);

	if (rows.length >= 2)
	{
		noteRow.insertBefore(rows.eq(Math.floor(rows.length / 2)));
	}
	else
	{
		contentContainer.append(noteRow);
	}
};

LearningWeapons.WorldTownScreenHireDialogModule_createDIV = WorldTownScreenHireDialogModule.prototype.createDIV;
WorldTownScreenHireDialogModule.prototype.createDIV = function (_parentDiv)
{
	LearningWeapons.WorldTownScreenHireDialogModule_createDIV.call(this, _parentDiv);

	this.mLWPreferredModuleIdx = null;
	this.mLWInUpdateDetailsPanel = false;
};

LearningWeapons.WorldTownScreenHireDialogModule_destroyDIV = WorldTownScreenHireDialogModule.prototype.destroyDIV;
WorldTownScreenHireDialogModule.prototype.destroyDIV = function ()
{
	this.mLWPreferredModuleIdx = null;
	this.mLWInUpdateDetailsPanel = false;
	LearningWeapons.WorldTownScreenHireDialogModule_destroyDIV.call(this);
};

// Reforged's updateDetailsPanel unconditionally calls toggleModule(1) (Perk
// Groups) whenever switching to a tried-out recruit, which flips the panel away
// from the player's chosen view (e.g. Clever Recruiter's stats view on module 0
// or the Perks view on module 2). Remember the last view the player manually
// toggled to and preserve it when switching between tried-out recruits.
if (typeof(WorldTownScreenHireDialogModule.prototype.toggleModule) === 'function')
{
	LearningWeapons.WorldTownScreenHireDialogModule_toggleModule = WorldTownScreenHireDialogModule.prototype.toggleModule;
	WorldTownScreenHireDialogModule.prototype.toggleModule = function (_idx)
	{
		if (this.mLWInUpdateDetailsPanel)
		{
			if (_idx === 1 &&
				this.mLWPreferredModuleIdx !== null &&
				this.mLWPreferredModuleIdx !== undefined &&
				this.mDetailsPanel !== null &&
				'mModules' in this.mDetailsPanel &&
				this.mLWPreferredModuleIdx >= 0 &&
				this.mLWPreferredModuleIdx < this.mDetailsPanel.mModules.length &&
				typeof(this.checkToggleModule) === 'function' &&
				this.checkToggleModule())
			{
				_idx = this.mLWPreferredModuleIdx;
			}

			LearningWeapons.WorldTownScreenHireDialogModule_toggleModule.call(this, _idx);
			return;
		}

		LearningWeapons.WorldTownScreenHireDialogModule_toggleModule.call(this, _idx);

		if (this.mDetailsPanel !== null && 'ActiveModuleIdx' in this.mDetailsPanel)
		{
			this.mLWPreferredModuleIdx = this.mDetailsPanel.ActiveModuleIdx;
		}
	};
}

LearningWeapons.WorldTownScreenHireDialogModule_updateDetailsPanel = WorldTownScreenHireDialogModule.prototype.updateDetailsPanel;
WorldTownScreenHireDialogModule.prototype.updateDetailsPanel = function (_element)
{
	this.mLWInUpdateDetailsPanel = true;
	try
	{
		LearningWeapons.WorldTownScreenHireDialogModule_updateDetailsPanel.call(this, _element);
	}
	finally
	{
		this.mLWInUpdateDetailsPanel = false;
	}

	if (typeof(this.checkToggleModule) === 'function' &&
		this.checkToggleModule() &&
		this.mDetailsPanel !== null)
	{
		if ('CharacterBackgroundPerkGroupsContainer' in this.mDetailsPanel &&
			this.mDetailsPanel.CharacterBackgroundPerkGroupsContainer !== null)
		{
			LearningWeapons.insertHireWeaponNoteRow(this.mDetailsPanel.CharacterBackgroundPerkGroupsContainer);
		}

		// Reforged binds the switch button tooltip to "+1" before calling
		// toggleModule(1). If we stayed on another module (so oldIdx === newIdx
		// and Reforged's toggleModule skipped updateTooltip), sync the tooltip
		// to match the active module.
		if (this.mLWPreferredModuleIdx !== null &&
			this.mLWPreferredModuleIdx !== undefined &&
			'ActiveModuleIdx' in this.mDetailsPanel &&
			'SwitchModuleContainer' in this.mDetailsPanel &&
			this.mDetailsPanel.SwitchModuleContainer !== null &&
			typeof(Reforged) !== 'undefined' && 'ID' in Reforged)
		{
			this.mDetailsPanel.SwitchModuleContainer.updateTooltip({
				contentType: 'msu-generic',
				modId: Reforged.ID,
				elementId: 'HireScreen.DescriptionContainer+' + this.mDetailsPanel.ActiveModuleIdx
			});
		}
	}
};
