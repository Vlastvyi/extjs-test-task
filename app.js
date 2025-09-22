// =============== Хранилище товаров ===============
var productsStore = Ext.create('Ext.data.Store', {
    fields: ['id', 'name', 'description', 'price', 'count'],
    data: [
        { id: 1, name: 'Notebook Lenovo', description: 'Ноутбук ThinkPad T460 14"FH...', price: 100, count: 2 },
        { id: 2, name: 'Keyboard OKLICK', description: 'Клавиатура OKLICK 140M, USB...', price: 50, count: 8 },
        { id: 3, name: 'Network adapter', description: 'Сетевой адаптер WiFi D-Link...', price: 7, count: 0 }
    ]
});

// =============== Функция фильтрации ===============
function applyFilters() {
    var idField = Ext.ComponentQuery.query('[name=idFilter]')[0];
    var descField = Ext.ComponentQuery.query('[name=descFilter]')[0];

    var idValue = idField?.getValue();
    var descValue = descField?.getValue();

    productsStore.clearFilter();

    if (idValue) {
        productsStore.addFilter({
            property: 'id',
            value: parseInt(idValue),
            operator: '='
        });
    }

    if (descValue) {
        productsStore.addFilter({
            property: 'description',
            value: descValue,
            operator: 'like'
        });
    }
}

// =============== Создание главного окна ===============
function createMainWindow() {
    // Главное окно
    Ext.create('Ext.container.Viewport', {
        layout: 'border',
        items: [
            {
                region: 'north',
                xtype: 'toolbar',
                height: 60,
                items: [
                    {
                        text: 'Товары',
                        handler: function() {
                            var tabPanel = Ext.getCmp('mainTabPanel');
                            var existingTab = tabPanel.down('panel[title="Товары"]');
                            if (existingTab) {
                                tabPanel.setActiveTab(existingTab);
                            } else {
                                tabPanel.add({
                                    title: 'Товары',
                                    closable: true,
                                    layout: 'fit',
                                    items: [{
                                        xtype: 'panel',
                                        layout: 'border',
                                        items: [
                                            {
                                                region: 'north',
                                                xtype: 'panel',
                                                layout: 'column',
                                                bodyPadding: 10,
                                                defaults: {
                                                    columnWidth: 0.5,
                                                    margin: '0 10 10 0'
                                                },
                                                items: [
                                                    {
                                                        xtype: 'textfield',
                                                        fieldLabel: 'ID',
                                                        name: 'idFilter',
                                                        listeners: {
                                                            specialkey: function(field, e) {
                                                                if (e.getKey() === e.ENTER) {
                                                                    applyFilters();
                                                                }
                                                            }
                                                        }
                                                    },
                                                    {
                                                        xtype: 'textfield',
                                                        fieldLabel: 'Описание',
                                                        name: 'descFilter',
                                                        listeners: {
                                                            specialkey: function(field, e) {
                                                                if (e.getKey() === e.ENTER) {
                                                                    applyFilters();
                                                                }
                                                            }
                                                        }
                                                    }
                                                ]
                                            },
                                            {
                                                region: 'center',
                                                xtype: 'grid',
                                                title: 'Список товаров',
                                                store: productsStore,
                                                columns: [
                                                    { text: 'ID', dataIndex: 'id', width: 50 },
                                                    { text: 'Имя', dataIndex: 'name', width: 200 },
                                                    { text: 'Описание', dataIndex: 'description', flex: 1 },
                                                    { text: 'Цена', dataIndex: 'price', width: 100 },
                                                    {
                                                        text: 'Кол-во',
                                                        dataIndex: 'count',
                                                        renderer: function(value) {
                                                            return value === 0 ? '<span style="color:red;">' + value + '</span>' : value;
                                                        }
                                                    }
                                                ],
                                                bbar: Ext.create('Ext.PagingToolbar', {
                                                    store: productsStore,
                                                    displayInfo: true,
                                                    displayMsg: 'Показано {0} - {1} из {2}',
                                                    emptyMsg: "Нет данных"
                                                }),
                                                listeners: {
                                                    itemclick: function(grid, record, item, index, e) {
                                                        // Проверяем, кликнули ли по ячейке "Имя"
                                                        var cell = e.getTarget('.x-grid-cell');
                                                        if (!cell) return;

                                                        var column = grid.view.getHeaderByCell(cell);
                                                        if (column && column.dataIndex === 'name') {
                                                            var name = record.get('name');
                                                            var price = record.get('price');
                                                            var count = record.get('count');

                                                            Ext.create('Ext.window.Window', {
                                                                title: 'Карточка товара: ' + name,
                                                                width: 400,
                                                                height: 250,
                                                                layout: 'fit',
                                                                items: [{
                                                                    xtype: 'form',
                                                                    bodyPadding: 20,
                                                                    defaults: {
                                                                        xtype: 'textfield',
                                                                        anchor: '100%',
                                                                        margin: '0 0 10 0'
                                                                    },
                                                                    items: [
                                                                        {
                                                                            xtype: 'displayfield',
                                                                            fieldLabel: 'ID',
                                                                            value: record.get('id')
                                                                        },
                                                                        {
                                                                            xtype: 'displayfield',
                                                                            fieldLabel: 'Наименование',
                                                                            value: name
                                                                        },
                                                                        {
                                                                            xtype: 'numberfield',
                                                                            fieldLabel: 'Цена',
                                                                            name: 'price',
                                                                            value: price,
                                                                            minValue: 0,
                                                                            decimalPrecision: 2
                                                                        },
                                                                        {
                                                                            xtype: 'numberfield',
                                                                            fieldLabel: 'Кол-во',
                                                                            name: 'count',
                                                                            value: count,
                                                                            minValue: 0
                                                                        }
                                                                    ],
                                                                    buttons: [{
                                                                        text: 'Сохранить',
                                                                        handler: function() {
                                                                            var form = this.up('form').getForm();
                                                                            if (form.isValid()) {
                                                                                var values = form.getValues();
                                                                                record.set('price', parseFloat(values.price));
                                                                                record.set('count', parseInt(values.count));

                                                                                Ext.Msg.alert('Успех', 'Данные сохранены!');
                                                                                this.up('window').close();
                                                                            }
                                                                        }
                                                                    }, {
                                                                        text: 'Отмена',
                                                                        handler: function() {
                                                                            this.up('window').close();
                                                                        }
                                                                    }]
                                                                }]
                                                            }).show();
                                                        }
                                                    }
                                                }
                                            }
                                        ]
                                    }]
                                }).show();
                            }
                        }
                    },
                    '->',
                    {
                        text: 'Выход',
                        handler: function() {
                            Ext.Msg.confirm('Подтверждение', 'Вы действительно хотите выйти?', function(btn) {
                                if (btn === 'yes') {
                                    window.location.reload();
                                }
                            });
                        }
                    }
                ]
            },
            {
                region: 'center',
                xtype: 'tabpanel',
                id: 'mainTabPanel',
                items: []
            }
        ]
    });
}

// =============== Точка входа — форма авторизации ===============
Ext.onReady(function() {

    Ext.create('Ext.window.Window', {
        title: 'Вход в систему',
        width: 400,
        height: 250,
        closable: false,
        layout: 'fit',
        items: [{
            xtype: 'form',
            bodyPadding: 20,
            defaults: {
                xtype: 'textfield',
                anchor: '100%',
                margin: '0 0 10 0'
            },
            items: [
                {
                    fieldLabel: 'Логин',
                    name: 'login',
                    allowBlank: false,
                    value: 'admin'
                },
                {
                    xtype: 'textfield',
                    inputType: 'password',
                    fieldLabel: 'Пароль',
                    name: 'password',
                    allowBlank: false,
                    value: 'padmin'
                }
            ],
            buttons: [{
                text: 'Войти',
                formBind: true,
                handler: function() {
                    var form = this.up('form').getForm();
                    var values = form.getValues();

                    if (values.login === 'admin' && values.password === 'padmin') {
                        this.up('window').close();
                        createMainWindow();
                    } else {
                        Ext.Msg.alert('Ошибка', 'Неверный логин или пароль');
                    }
                }
            }]
        }],
        listeners: {
            afterrender: function() {
                this.down('textfield[name=login]').focus();
            }
        }
    }).show();

});