var LearningWeapons = LearningWeapons || {};

LearningWeapons.stretchTooltipBackgrounds = function (_container, _enable)
{
	if (_container === null || _container.length === 0)
	{
		return;
	}

	if (!_enable)
	{
		_container.find('.lw-bg-stretched').each(function ()
		{
			this.style.backgroundSize = '';
		}).removeClass('lw-bg-stretched');
		return;
	}

	var targets = _container.children()
		.add(_container.find('.lw-wide-ancestor, .ui-control-tooltip-module-bottom-devider'));

	targets.each(function ()
	{
		// Reset any inline background-size we previously added so we read the
		// active stylesheet default before stretching horizontally.
		this.style.backgroundSize = '';

		var computed = window.getComputedStyle(this);
		if (!computed || !computed.backgroundImage || computed.backgroundImage === 'none')
		{
			return;
		}

		var bgSize = computed.backgroundSize;
		if (!bgSize || bgSize === 'cover' || bgSize === 'contain')
		{
			return;
		}

		// Stretch only the horizontal background dimension to 100% while
		// preserving the original vertical size of headers and dividers.
		var layers = bgSize.split(',');
		var changed = false;
		for (var i = 0; i < layers.length; ++i)
		{
			var parts = layers[i].trim().split(/\s+/);
			if (parts.length >= 2 && parts[0] !== '100%' && parts[0] !== 'cover' && parts[0] !== 'contain')
			{
				layers[i] = '100% ' + parts[1];
				changed = true;
			}
			else if (parts.length === 1 && parts[0] !== '100%' && parts[0] !== 'cover' && parts[0] !== 'contain')
			{
				layers[i] = ($(this).hasClass('ui-control-tooltip-module-bottom-devider') ? '100% 100%' : '100% auto');
				changed = true;
			}
		}

		if (changed)
		{
			this.style.backgroundSize = layers.join(', ');
			$(this).addClass('lw-bg-stretched');
		}
	});
};

LearningWeapons.TooltipModule_buildFromData = TooltipModule.prototype.buildFromData;
TooltipModule.prototype.buildFromData = function (_data, _shouldBeUpdated, _contentType)
{
	var isWide = false;
	if (_data !== null && jQuery.isArray(_data))
	{
		for (var i = 0; i < _data.length; ++i)
		{
			if (_data[i] !== null && typeof(_data[i]) === 'object' && _data[i].lwWideTooltip === true)
			{
				isWide = true;
				break;
			}
		}
	}

	if (this.mContainer !== null)
	{
		LearningWeapons.stretchTooltipBackgrounds(this.mContainer, false);
		this.mContainer.find('.lw-wide-ancestor, .lw-flex-row, .lw-flex-grow, .lw-single-col-row')
			.removeClass('lw-wide-ancestor lw-flex-row lw-flex-grow lw-single-col-row');
		this.mContainer.toggleClass('lw-wide-tooltip', isWide);
	}

	LearningWeapons.TooltipModule_buildFromData.call(this, _data, _shouldBeUpdated, _contentType);

	if (this.mContainer !== null)
	{
		if (isWide)
		{
			var container = this.mContainer;

			// Enable vanilla's full-width variant so we inherit Reforged's
			// wider 315px parchment texture instead of stretching the 255px one.
			container.addClass('is-full-width');
			container.addClass('lw-wide-tooltip');

			// Ensure every wrapper ancestor between .tooltip-module and any
			// .row expands to the full width of the widened tooltip.
			container.find('.row').parentsUntil(container).addClass('lw-wide-ancestor');

			// Switch every icon + text row to flexbox without relying on the
			// exact class name vanilla gives the right-hand text column.
			container.find('.l-left-column').each(function ()
			{
				var leftCol = $(this);
				var rowContainer = leftCol.parent();
				rowContainer.addClass('lw-flex-row');
				rowContainer.parentsUntil(container).addClass('lw-wide-ancestor');

				leftCol.siblings().each(function ()
				{
					var sib = $(this);
					if (!sib.hasClass('row') && !sib.hasClass('clear') && !sib.hasClass('clearfix') && !sib.hasClass('l-left-column'))
					{
						sib.addClass('lw-flex-grow');
					}
				});
			});

			// Single-column rows (no icon column) should let all inner block
			// wrappers expand to the full tooltip width.
			container.find('.row').each(function ()
			{
				var row = $(this);
				if (row.find('.l-left-column').length === 0)
				{
					row.addClass('lw-single-col-row');
				}
			});

			LearningWeapons.stretchTooltipBackgrounds(container, true);
		}
		else
		{
			this.mContainer.removeClass('lw-wide-tooltip');
		}
	}
};
