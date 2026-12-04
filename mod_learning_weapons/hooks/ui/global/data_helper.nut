::LearningWeapons.HooksMod.hook("scripts/ui/global/data_helper", function(q) {
	q.addCharacterToUIData = @(__original) function( _entity, _target )
	{
		__original(_entity, _target);

		if (_entity == null || ::MSU.isNull(_entity) || !::MSU.isKindOf(_entity, "player"))
			return;

		local summary = ::LearningWeapons.getProgressSummary(_entity);
		_target.lwUnlockedWeaponGroups <- summary.UnlockedCount;
		_target.lwTotalWeaponGroups <- summary.TotalCount;
	};
});
