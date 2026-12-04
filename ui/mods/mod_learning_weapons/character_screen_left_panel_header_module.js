var LearningWeapons = LearningWeapons || {};

LearningWeapons.CharacterScreenLeftPanelHeaderModule_createDIV = CharacterScreenLeftPanelHeaderModule.prototype.createDIV;
CharacterScreenLeftPanelHeaderModule.prototype.createDIV = function (_parentDiv)
{
	LearningWeapons.CharacterScreenLeftPanelHeaderModule_createDIV.call(this, _parentDiv);

	this.mLWWeaponBadge = null;
	this.mLWWeaponBadgeLabel = null;
	if (this.mXPProgressbar !== null)
	{
		this.mLWWeaponBadge = $('<div class="lw-xp-weapon-badge"/>');
		this.mLWWeaponBadge.append($('<img src="' + Path.GFX + 'ui/icons/melee_skill.png"/>'));
		this.mLWWeaponBadgeLabel = $('<span class="lw-xp-weapon-badge-label text-font-very-small">0/12</span>');
		this.mLWWeaponBadge.append(this.mLWWeaponBadgeLabel);
		this.mXPProgressbar.append(this.mLWWeaponBadge);
	}
};

LearningWeapons.CharacterScreenLeftPanelHeaderModule_destroyDIV = CharacterScreenLeftPanelHeaderModule.prototype.destroyDIV;
CharacterScreenLeftPanelHeaderModule.prototype.destroyDIV = function ()
{
	if (this.mLWWeaponBadge !== null && this.mLWWeaponBadge !== undefined)
	{
		this.mLWWeaponBadge.remove();
		this.mLWWeaponBadge = null;
		this.mLWWeaponBadgeLabel = null;
	}

	LearningWeapons.CharacterScreenLeftPanelHeaderModule_destroyDIV.call(this);
};

LearningWeapons.CharacterScreenLeftPanelHeaderModule_updateControls = CharacterScreenLeftPanelHeaderModule.prototype.updateControls;
CharacterScreenLeftPanelHeaderModule.prototype.updateControls = function (_data)
{
	LearningWeapons.CharacterScreenLeftPanelHeaderModule_updateControls.call(this, _data);

	if (this.mXPProgressbar === null || _data === null || typeof(_data) !== 'object')
	{
		return;
	}

	if (this.mLWWeaponBadge !== null && this.mLWWeaponBadge !== undefined && this.mLWWeaponBadgeLabel !== null)
	{
		if ('lwUnlockedWeaponGroups' in _data && 'lwTotalWeaponGroups' in _data)
		{
			this.mLWWeaponBadgeLabel.text(_data.lwUnlockedWeaponGroups + '/' + _data.lwTotalWeaponGroups);
			this.mLWWeaponBadge.toggleClass('lw-has-unlocks', _data.lwUnlockedWeaponGroups > 0);
			this.mLWWeaponBadge.show();
		}
		else
		{
			this.mLWWeaponBadge.hide();
		}
	}

	// Vanilla binds the experience bar tooltip without an entity ID, so the
	// backend has no way of knowing which brother's weapon progress to show.
	// updateControls only receives the character data (which has no ID), so ask
	// the datasource for the full selected brother instead.
	var selectedBrother = this.mDataSource.getSelectedBrother();
	if (selectedBrother === null || !(CharacterScreenIdentifier.Entity.Id in selectedBrother))
	{
		return;
	}

	this.mXPProgressbar.unbindTooltip();
	this.mXPProgressbar.bindTooltip({
		contentType: 'ui-element',
		elementId: TooltipIdentifier.CharacterScreen.LeftPanelHeaderModule.Experience,
		entityId: selectedBrother[CharacterScreenIdentifier.Entity.Id]
	});
};
