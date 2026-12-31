use tauri_plugin_sql::{Migration, MigrationKind};
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let migrations = vec![Migration {
        version: 1,
        description: "create_hobbies",
        sql: r#"
            CREATE TABLE hobbies (
                id INTEGER PRIMARY KEY,
                title TEXT NOT NULL,
                details TEXT NOT NULL,
                image TEXT NOT NULL,
                tags TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
                );
                
                INSERT INTO hobbies (title, details, image, tags) VALUES
                    ('Coffee', 'Drinking coffee at local coffee shops.', 'builtin:coffee',
                '["social","reflective"]'),
                    ('Homemade iSpy', 'Make your own iSpy! Why not!', 'builtin:ispy',
                '["creative"]'),
                    ('Hiking', 'Getting out in nature and exploring.', 'builtin:hiking',
                    '["physical"]'),
                    ('Woodcarving', 'Make something useful out of natural wood.', 'builtin:woodcarving',
                    '["creative"]'),
                    ('Crochet', 'Crochet a wearable item!', 'builtin:crochet',
                    '["creative"]'),
                    ('Running', 'Get outside and explore!', 'builtin:running',
                    '["physical"]'),
                    ('Drawing', 'Make something colorful.', 'builtin:draw',
                    '["creative"]');
                "#,
        kind: MigrationKind::Up,
    }, Migration {
        version: 2,
        description: "add_punch_cards",
        sql: r#"
            ALTER TABLE hobbies ADD COLUMN punch_image TEXT NOT NULL DEFAULT '';
            ALTER TABLE hobbies ADD COLUMN punch_goal INTEGER NOT NULL DEFAULT 8;
            
            CREATE TABLE punches (
                id INTEGER PRIMARY KEY,
                hobby_id INTEGER NOT NULL REFERENCES hobbies(id) ON DELETE CASCADE,
                card_number INTEGER NOT NULL,
                x REAL NOT NULL,
                y REAL NOT NULL,
                punched_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
                "#,
                kind: MigrationKind::Up,                
    }];
    
    tauri::Builder::default()
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(
            tauri_plugin_sql::Builder::default()
                .add_migrations("sqlite:hobbies.db", migrations)
                .build(),
        )
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while building tauri application");
}
