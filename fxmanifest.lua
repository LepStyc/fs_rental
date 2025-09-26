fx_version 'cerulean'
game 'gta5'
lua54 'yes'

name 'fs'
author 'Your Name'
description 'Your resource description'
version '1.0.0'

shared_scripts {
    '@ox_lib/init.lua',
    '@es_extended/imports.lua'
}


-- ui_page 'web/dist/index.html'

files {
    'config.json',
    'client/*.lua',
    'web/dist/index.html',
    'web/dist/**/*',
}

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server.lua'
}

client_scripts {
    'client.lua'
}

dependencies {
    'ox_lib'
}