var LearningWeapons = LearningWeapons || {};

LearningWeapons.WorldTownScreenHireDialogModule_createDIV = WorldTownScreenHireDialogModule.prototype.createDIV;
WorldTownScreenHireDialogModule.prototype.createDIV = function (_parentDiv)
{
	LearningWeapons.WorldTownScreenHireDialogModule_createDIV.call(this, _parentDiv);

	this.mLWPreferredModuleIdx = null;
	this.mLWInUpdateDetailsPanel = false;

	if (this.mDetailsPanel === null || typeof(this.mDetailsPanel) !== 'object')
	{
		return;
	}

	var noteText = 'Weapon perk groups are unlocked in combat (hover a brother\'s Experience bar to track progress).';

	if ('CharacterBackgroundPerkGroupsContainer' in this.mDetailsPanel && this.mDetailsPanel.CharacterBackgroundPerkGroupsContainer !== null)
	{
		this.mDetailsPanel.CharacterBackgroundPerkGroupsContainer.append(
			$('<div class="lw-hire-weapon-note text-font-very-small font-color-description"/>').text(noteText)
		);
	}

	if ('CharacterBackgroundPerksContainer' in this.mDetailsPanel && this.mDetailsPanel.CharacterBackgroundPerksContainer !== null)
	{
		this.mDetailsPanel.CharacterBackgroundPerksContainer.append(
			$('<div class="lw-hire-weapon-note text-font-very-small font-color-description"/>').text(noteText)
		);
	}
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

	// Reforged binds the switch button tooltip to "+1" before calling
	// toggleModule(1). If we stayed on another module (so oldIdx === newIdx and
	// Reforged's toggleModule skipped updateTooltip), sync the tooltip to match
	// the active module.
	if (this.mLWPreferredModuleIdx !== null &&
		this.mLWPreferredModuleIdx !== undefined &&
		typeof(this.checkToggleModule) === 'function' &&
		this.checkToggleModule() &&
		this.mDetailsPanel !== null &&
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
};
