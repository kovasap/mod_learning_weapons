::include("mod_learning_weapons/helpers.nut");
::include("mod_learning_weapons/hooks/config/tip_of_the_day.nut");
::include("mod_learning_weapons/hooks/entity/tactical/player.nut");
::include("mod_learning_weapons/hooks/entity/tactical/actor.nut");
::include("mod_learning_weapons/hooks/skills/actives/polearm_displacement.nut");
::include("mod_learning_weapons/hooks/scenarios/world/starting_scenario.nut");
::include("mod_learning_weapons/hooks/ui/global/data_helper.nut");
::include("mod_learning_weapons/hooks/ui/screens/tooltip/tooltip_events.nut");

::Hooks.registerJS("ui/mods/mod_learning_weapons/character_screen_left_panel_header_module.js");
::Hooks.registerJS("ui/mods/mod_learning_weapons/world_town_screen_hire_dialog_module.js");
::Hooks.registerJS("ui/mods/mod_learning_weapons/tooltip_module.js");
::Hooks.registerCSS("ui/mods/mod_learning_weapons/learning_weapons.css");
